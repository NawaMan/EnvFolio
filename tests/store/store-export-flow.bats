#!/usr/bin/env bats

# `folio export` end to end, with the answers to its prompts piped in. The tests climb a
# ladder: each gives one more input as an option, and answers only the prompts that are left.
# Runs the real script against a throwaway GPG home and store. gpg's own passphrase prompt is a
# fake pinentry (use-pinentry) that answers with a set passphrase.

load fake-pinentry

setup() {
    SANDBOX=$(mktemp -d)
    export HOME="$SANDBOX/home"
    export GIT_CONFIG_GLOBAL="$SANDBOX/no-gitconfig"
    export GIT_CONFIG_NOSYSTEM=1
    unset GIT_AUTHOR_NAME GIT_AUTHOR_EMAIL GIT_COMMITTER_NAME GIT_COMMITTER_EMAIL EMAIL
    export GNUPGHOME="$SANDBOX/gnupg"
    export FOLIO_STORE_DIR="$SANDBOX/store"
    export XDG_STATE_HOME="$SANDBOX/state"
    export TMPDIR="$SANDBOX/tmp"
    export USER=sb-test-nobody
    unset PASSWORD_STORE_DIR
    mkdir -p "$HOME" "$SANDBOX/out" "$TMPDIR" && mkdir -m 700 "$GNUPGHOME" "$SANDBOX/there-gnupg"
    [[ $GNUPGHOME == "$SANDBOX"/* && $FOLIO_STORE_DIR == "$SANDBOX"/* && $HOME == "$SANDBOX"/* ]]

    FOLIO="$BATS_TEST_DIRNAME/../../folio"
    make-store
    make-server-key
}

teardown() {
    gpgconf --kill all 2>/dev/null || true
    GNUPGHOME="$SANDBOX/there-gnupg" gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# --- Helpers ------------------------------------------------------------------

# A store with two texts and two secrets, encrypted to a throwaway no-passphrase key.
make-store() {
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
    "$FOLIO" insert text -t "https://example.com" web/home < /dev/null >/dev/null
    "$FOLIO" insert text -t "jane" web/user < /dev/null >/dev/null
    "$FOLIO" insert secret web/github < <(printf 's3cr3t\ns3cr3t\n') >/dev/null
    "$FOLIO" insert secret aws/key < <(printf 'AKIA\nAKIA\n') >/dev/null
}

# The server's key, in its own GPG home; its public part in $SANDBOX/server.asc.
make-server-key() {
    GNUPGHOME="$SANDBOX/there-gnupg" gpg --batch --passphrase '' \
        --quick-generate-key "Server <server@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    GNUPGHOME="$SANDBOX/there-gnupg" gpg --armor --export server@example.com > "$SANDBOX/server.asc"
}

# export-answering [<answer>...] -- [<option>...]: run `folio export <option>...` with the
# answers on stdin, one per line (stdin is empty when there are none). After the lock comes the
# question of a passphrase on the export's own key: "" is no. --key-type classical keeps the
# key-kind question out, which a gpg that can make a post-quantum key would ask.
export-answering() {
    local answers=()
    while (( $# > 0 )) && [[ $1 != -- ]]; do answers+=("$1") ; shift ; done
    (( $# > 0 )) && shift
    if (( ${#answers[@]} > 0 )); then
        run "$FOLIO" export --key-type classical "$@" < <(printf '%s\n' "${answers[@]}")
    else
        run "$FOLIO" export --key-type classical "$@" < /dev/null
    fi
}

# The one export file in <folder>.
export-file-in() {
    local files=("$1"/*.folio)
    [ "${#files[@]}" -eq 1 ] && [ -f "${files[0]}" ] && printf '%s\n' "${files[0]}"
}

# The items in export <file>, one per line, sorted. Opened with <passphrase>, or --server for the
# server's key. Nothing cached: a wrong passphrase must fail.
items-in() {
    local file=$1 how=$2
    gpgconf --kill gpg-agent
    if [[ $how == --server ]]; then
        GNUPGHOME="$SANDBOX/there-gnupg" gpg --batch --quiet --decrypt "$file" 2>/dev/null
    else
        gpg --batch --quiet --no-symkey-cache --pinentry-mode loopback --passphrase "$how" \
            --decrypt "$file" 2>/dev/null
    fi | tar -tzf - | awk '/^store\/.*\.(txt|gpg)$/ { sub(/^store\//, "") ; print }' | sort
}

# The export is <file>, it opens with <how> (and not with a wrong passphrase), and holds <item>....
assert-export() {
    local file=$1 how=$2 ; shift 2
    [ "$status" -eq 0 ]
    [ -f "$file" ]
    [ "$(items-in "$file" "$how")" = "$(printf '%s\n' "$@" | sort)" ]
    if [[ $how != --server ]]; then
        [ -z "$(items-in "$file" "not-$how")" ]
    fi
}

# Nothing written: no export in $SANDBOX/out or the current folder, nothing left in TMPDIR.
assert-nothing-made() {
    [ "$status" -ne 0 ]
    [ -z "$(ls -A "$SANDBOX/out")" ]
    [ -z "$(ls "$PWD"/*.folio 2>/dev/null)" ]
    [ -z "$(ls -A "$TMPDIR")" ]
}

ALL=(aws/key.gpg web/github.gpg web/home.txt web/user.txt)

# --- One more option per step ---------------------------------------------------

@test "export flow 1: nothing given — picks items, asks the file and the lock; gpg asks the passphrase" {
    use-pinentry pw-one
    cd "$SANDBOX/out"
    export-answering all "" "" "" 1 "" --
    [[ $output == *"Which items?"* && $output == *"File ["* && $output == *"How should the file be locked?"* ]] || false
    [[ $output == *"gpg asks for it when it locks the file"* ]] || false
    assert-export "$(export-file-in "$SANDBOX/out")" pw-one "${ALL[@]}"
}

@test "export flow 2: <name> — asks the file and the lock" {
    use-pinentry pw-two
    cd "$SANDBOX/out"
    export-answering "" "" "" 1 "" -- web
    [[ $output != *"Which items?"* && $output == *"File ["* && $output == *"How should the file be locked?"* ]] || false
    [[ $output == *"left out 1 secret(s) under 'web'"* ]] || false
    assert-export "$(export-file-in "$SANDBOX/out")" pw-two web/home.txt web/user.txt
}

@test "export flow 3: <name> --secrets — the folder's secrets too" {
    use-pinentry pw-three
    cd "$SANDBOX/out"
    export-answering "" "" "" 1 "" -- --secrets web
    [[ $output != *"Which items?"* ]] || false
    assert-export "$(export-file-in "$SANDBOX/out")" pw-three web/github.gpg web/home.txt web/user.txt
}

@test "export flow 3b: the file typed at the prompt — written there" {
    use-pinentry pw-three-b
    export-answering "$SANDBOX/out/typed.folio" "" "" 1 "" -- --secrets web
    [[ $output == *"File ["* ]] || false
    assert-export "$SANDBOX/out/typed.folio" pw-three-b web/github.gpg web/home.txt web/user.txt
}

@test "export flow 4: + -o <file> — written there, not asked" {
    use-pinentry pw-four
    export-answering "" "" 1 "" -- --secrets -o "$SANDBOX/out/to-server.folio" web
    [[ $output != *"Which items?"* && $output != *"File ["* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" pw-four web/github.gpg web/home.txt web/user.txt
}

@test "export flow 5: + --file-passphrase-fd — asks nothing" {
    # bats keeps fd 3 for itself: fd 5 carries the passphrase.
    run "$FOLIO" export --secrets -o "$SANDBOX/out/to-server.folio" --file-passphrase-fd 5 web \
        < /dev/null 5< <(printf '%s\n' pw-five)
    [[ $output != *"Which items?"* && $output != *"How should the file be locked?"* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" pw-five web/github.gpg web/home.txt web/user.txt
}

@test "export flow 5b: --file-passphrase-fd leaves stdin free for picking the items" {
    run "$FOLIO" export --key-type classical -o "$SANDBOX/out/to-server.folio" --file-passphrase-fd 5 \
        < <(printf '%s\n' "1 3") 5< <(printf '%s\n' pw-five-b)
    [[ $output == *"Which items?"* && $output != *"How should the file be locked?"* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" pw-five-b aws/key.gpg web/home.txt
}

@test "export flow 6: --file-passphrase-stdin instead — asks nothing" {
    export-answering pw-six -- --secrets -o "$SANDBOX/out/to-server.folio" --file-passphrase-stdin web
    [[ $output != *"Which items?"* && $output != *"How should the file be locked?"* ]] || false
    [[ $output != *"Set a passphrase on the export's own key"* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" pw-six web/github.gpg web/home.txt web/user.txt
}

@test "export flow 7: a public key from the keyring, picked from the list" {
    gpg --batch --quiet --import "$SANDBOX/server.asc" 2>/dev/null
    # The list: 1) Test User (the store's key), 2) Server, 3) a key file or another id.
    export-answering "" "" 2 2 -- --secrets -o "$SANDBOX/out/to-server.folio" web
    [[ $output == *"Which public key?"* && $output == *"Server <server@example.com>"* ]] || false
    [[ $output != *"Public key ["* ]] || false
    [[ $output == *"Lock: to "*"Server <server@example.com>"* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" --server web/github.gpg web/home.txt web/user.txt
}

@test "export flow 7b: a key file, through the list's last choice" {
    # The list: 1) Test User (the store's key), 2) a key file or another id.
    export-answering "" "" 2 2 "$SANDBOX/server.asc" -- --secrets -o "$SANDBOX/out/to-server.folio" web
    [[ $output == *"Which public key?"* && $output == *"Public key ["* ]] || false
    [[ $output == *"Lock: to "*"Server <server@example.com>"* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" --server web/github.gpg web/home.txt web/user.txt
}

@test "export flow 7c: no usable public key in the keyring — straight to the key file" {
    # Test User's key disabled: nothing left to list.
    printf 'disable\nsave\n' | gpg --batch --command-fd 0 --edit-key test@example.com 2>/dev/null
    run bash -c 'source "$1" ; list-public-keys' _ "$FOLIO"
    [ -z "$output" ]
    export-answering "" "" 2 "$SANDBOX/server.asc" -- --secrets -o "$SANDBOX/out/to-server.folio" web
    [[ $output != *"Which public key?"* && $output == *"Public key ["* ]] || false
}

@test "export flow 8: --to <key> instead — asks nothing" {
    export-answering -- --secrets -o "$SANDBOX/out/to-server.folio" --to "$SANDBOX/server.asc" web
    [[ $output != *"Which items?"* && $output != *"How should the file be locked?"* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" --server web/github.gpg web/home.txt web/user.txt
}

# --- Failures leave nothing behind ---------------------------------------------

@test "export flow: a --to that matches no key — fails before the export's key is made" {
    export-answering -- -o "$SANDBOX/out/items.folio" --to nobody@example.com web
    [[ $output == *"No public key"* && $output != *"Make the export's own key"* ]] || false
    assert-nothing-made
}

@test "export flow: a --to file with two keys — asks for one by its fingerprint, nothing made" {
    mkdir -m 700 "$SANDBOX/two"
    GNUPGHOME="$SANDBOX/two" gpg --batch --passphrase '' --quick-generate-key "One <one@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    GNUPGHOME="$SANDBOX/two" gpg --batch --passphrase '' --quick-generate-key "Two <two@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    GNUPGHOME="$SANDBOX/two" gpg --armor --export > "$SANDBOX/two.asc"
    GNUPGHOME="$SANDBOX/two" gpgconf --kill all
    export-answering -- -o "$SANDBOX/out/items.folio" --to "$SANDBOX/two.asc" web
    [ "$status" -eq 1 ]
    [[ $output == *"holds or matches more than one key; give one by its fingerprint."* ]] || false
    assert-nothing-made
}

@test "export flow: a public key asked for that matches none — nothing made" {
    export-answering "" "" 2 2 nobody@example.com -- -o "$SANDBOX/out/items.folio" web
    [[ $output == *"No public key"* ]] || false
    assert-nothing-made
}

@test "export flow: input ends at the lock question — nothing made" {
    export-answering -- -o "$SANDBOX/out/items.folio" web
    [[ $output == *"Cancelled"* ]] || false
    assert-nothing-made
}

@test "export flow: gpg's passphrase prompt cancelled — nothing made" {
    use-pinentry --cancel
    export-answering "" "" 1 "" -- -o "$SANDBOX/out/items.folio" web
    [[ $output == *"Packing the export failed"* ]] || false
    assert-nothing-made
}

@test "export flow: the file already exists — fails before asking the lock" {
    touch "$SANDBOX/out/taken.folio"
    export-answering -- -o "$SANDBOX/out/taken.folio" web
    [[ $output == *"already exists"* && $output != *"How should the file be locked?"* ]] || false
    [ "$(ls -A "$SANDBOX/out")" = taken.folio ]
}

@test "export flow: --file-passphrase-fd on a closed fd — nothing made" {
    export-answering -- -o "$SANDBOX/out/items.folio" --file-passphrase-fd 7 web
    [[ $output == *"no such file descriptor"* ]] || false
    assert-nothing-made
}

@test "export flow: told before gpg asks the file's passphrase; input ends there — nothing made" {
    use-pinentry pw
    export-answering "" "" 1 -- -o "$SANDBOX/out/items.folio" web
    [[ $output == *"Next, gpg will ask you to choose a passphrase for the export file"* && $output == *"Cancelled"* ]] || false
    assert-nothing-made
}

@test "export flow: locked to a key — no word about a passphrase" {
    export-answering -- -o "$SANDBOX/out/items.folio" --to "$SANDBOX/server.asc" web
    [ "$status" -eq 0 ]
    [[ $output != *"Next, gpg asks"* ]] || false
}

# --- A passphrase on the export's own key -----------------------------------------

# The key.asc in export <file>, opened with <passphrase>, into $SANDBOX/unpack.
unpack-key() {
    mkdir -p "$SANDBOX/unpack"
    gpg --batch --quiet --no-symkey-cache --pinentry-mode loopback --passphrase "$2" \
        --decrypt "$1" 2>/dev/null | tar -xzf - -C "$SANDBOX/unpack" key.asc
    [ -s "$SANDBOX/unpack/key.asc" ]
}

@test "export flow: the key's passphrase — asked, no by default; the key in the file has none" {
    run "$FOLIO" export --secrets -o "$SANDBOX/out/to-server.folio" --file-passphrase-fd 5 web \
        < <(printf '\n') 5< <(printf '%s\n' pw-key-no)
    [[ $output == *"Set a passphrase on the export's own key too?"* ]] || false
    [[ $output == *"Key passphrase: none"* && $output != *"passphrase of the export's own key"* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" pw-key-no web/github.gpg web/home.txt web/user.txt
    unpack-key "$SANDBOX/out/to-server.folio" pw-key-no
    run bash -c 'source "$1" ; is-protected-key "$2"' _ "$FOLIO" "$SANDBOX/unpack/key.asc"
    [ "$status" -ne 0 ]
}

@test "export flow: the key's passphrase — yes: asked before the lock; gpg asks it after the items; the key in the file has one" {
    # The fake pinentry answers both: the file's passphrase and the key's. Classical: one part, so
    # gpg asks to choose it once, then once more to pack it.
    use-pinentry pw-key-yes
    export-answering y 1 "" "" -- --secrets --key-type classical -o "$SANDBOX/out/to-server.folio" web
    [[ $output == *"Set a passphrase on the export's own key too?"*"How should the file be locked?"* ]] || false
    [[ $output == *"Key passphrase: yes"* ]] || false
    # In order: the items copied, then Lock 2 (to choose, then again to pack), then Lock 1.
    [[ $output == *"Copied"*"Lock 2  the passphrase of the export's own key"*"◀ gpg asks for this one now"*"Next, gpg asks for Lock 2"*"choose it (and type it again), then once more to pack"* ]] || false
    [[ $output == *"◀ gpg asks for this one again, to pack it"*"gpg asks for Lock 2 once more"*"Lock 1  the file's passphrase"*"◀ gpg asks for this one now"*"for the export file (twice): Lock 1."* ]] || false
    [[ $output == *"and the passphrase of the export's own key."* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" pw-key-yes web/github.gpg web/home.txt web/user.txt
    unpack-key "$SANDBOX/out/to-server.folio" pw-key-yes
    run bash -c 'source "$1" ; is-protected-key "$2"' _ "$FOLIO" "$SANDBOX/unpack/key.asc"
    [ "$status" -eq 0 ]
}

@test "export flow: the key's passphrase prompt cancelled — nothing made" {
    use-pinentry --cancel
    export-answering y "" -- --to "$SANDBOX/server.asc" -o "$SANDBOX/out/items.folio" web
    [[ $output == *"Setting the passphrase of the export's own key failed"* ]] || false
    assert-nothing-made
}

@test "export flow: --key-passphrase-fd — not asked; taken out of the file, the key opens nothing without it" {
    run "$FOLIO" export --secrets -o "$SANDBOX/out/to-server.folio" --file-passphrase-fd 5 --key-passphrase-fd 6 web \
        < /dev/null 5< <(printf '%s\n' pw-file) 6< <(printf '%s\n' pw-key)
    [ "$status" -eq 0 ]
    [[ $output != *"Set a passphrase on the export's own key too?"* && $output != *"◀ gpg asks"* ]] || false
    [[ $output == *"Key passphrase: yes: from --key-passphrase-fd"* ]] || false
    assert-export "$SANDBOX/out/to-server.folio" pw-file web/github.gpg web/home.txt web/user.txt
    # The whole file unpacked by hand, as a folder left behind would be: its key, and a secret.
    mkdir -p "$SANDBOX/unpack" && mkdir -m 700 "$SANDBOX/k"
    gpg --batch --quiet --no-symkey-cache --pinentry-mode loopback --passphrase pw-file \
        --decrypt "$SANDBOX/out/to-server.folio" 2>/dev/null | tar -xzf - -C "$SANDBOX/unpack"
    run bash -c 'source "$1" ; is-protected-key "$2"' _ "$FOLIO" "$SANDBOX/unpack/key.asc"
    [ "$status" -eq 0 ]
    GNUPGHOME="$SANDBOX/k" gpg --batch --quiet --import "$SANDBOX/unpack/key.asc" 2>/dev/null
    run env GNUPGHOME="$SANDBOX/k" gpg --batch --quiet --pinentry-mode loopback --passphrase wrong \
        --decrypt "$SANDBOX/unpack/store/web/github.gpg"
    [ "$status" -ne 0 ]
    run env GNUPGHOME="$SANDBOX/k" gpg --batch --quiet --pinentry-mode loopback --passphrase pw-key \
        --decrypt "$SANDBOX/unpack/store/web/github.gpg"
    [ "$status" -eq 0 ]
    [ "$output" = s3cr3t ]
    GNUPGHOME="$SANDBOX/k" gpgconf --kill all
}

@test "export flow: --key-passphrase-fd on a closed fd, or the file's own fd — nothing made" {
    run "$FOLIO" export -o "$SANDBOX/out/items.folio" --file-passphrase-fd 5 --key-passphrase-fd 7 web \
        < /dev/null 5< <(printf 'x\n')
    [[ $output == *"--key-passphrase-fd 7: no such file descriptor is open."* ]] || false
    assert-nothing-made
    run "$FOLIO" export -o "$SANDBOX/out/items.folio" --file-passphrase-fd 5 --key-passphrase-fd 5 web \
        < /dev/null 5< <(printf 'x\n')
    [[ $output == *"need a file descriptor each"* ]] || false
    assert-nothing-made
}
