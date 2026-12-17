#!/usr/bin/env bats

# folio exec --from and folio shell --from, through the real ./folio: the entries come from an
# export file, on a machine ("there") with its own throwaway GPG home and no store at all.

# shellcheck disable=SC2016  # the '$VAR's are for the command Folio runs to expand, not this file
bats_require_minimum_version 1.5.0    # run --separate-stderr

setup() {
    SANDBOX=$(mktemp -d)
    export HOME="$SANDBOX/home"
    export GIT_CONFIG_GLOBAL="$SANDBOX/no-gitconfig"
    export GIT_CONFIG_NOSYSTEM=1
    export GNUPGHOME="$SANDBOX/gnupg"
    export FOLIO_STORE_DIR="$SANDBOX/store"
    export PASSWORD_STORE_DIR="$FOLIO_STORE_DIR"
    export XDG_STATE_HOME="$SANDBOX/state"
    export TMPDIR="$SANDBOX/tmp"
    export USER=sb-test-nobody
    mkdir -p "$HOME" "$TMPDIR" && mkdir -m 700 "$GNUPGHOME" "$SANDBOX/there-gnupg"
    [[ $FOLIO_STORE_DIR == "$SANDBOX"/* && $GNUPGHOME == "$SANDBOX"/* ]]
    FOLIO="$BATS_TEST_DIRNAME/../../folio"
    FILE="$SANDBOX/items.folio"
}

teardown() {
    gpgconf --kill all 2>/dev/null || true
    GNUPGHOME="$SANDBOX/there-gnupg" gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# A store with texts gh/user, git/email, @nawa/gh/user and secrets gh/token, @nawa/gh/token,
# exported (all of it, secrets too) to $FILE with the passphrase "export pass".
make-export() {
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
    "$FOLIO" insert text -t "shared-user"      gh/user         < /dev/null
    "$FOLIO" insert text -t "test@example.com" git/email       < /dev/null
    "$FOLIO" insert text -t "nawa-user"        "@nawa/gh/user" < /dev/null
    "$FOLIO" insert secret -m gh/token         < <(printf 'shared-token\n') >/dev/null
    "$FOLIO" insert secret -m "@nawa/gh/token" < <(printf 'nawa-token\n')   >/dev/null
    "$FOLIO" export -o "$FILE" --secrets --file-passphrase-stdin gh git @nawa \
        < <(printf 'export pass\n') >/dev/null 2>&1
    [ -f "$FILE" ]
}

# Switch to "there": its own empty GPG home, and no store.
go-there() {
    gpgconf --kill all 2>/dev/null || true
    export GNUPGHOME="$SANDBOX/there-gnupg"
    export FOLIO_STORE_DIR="$SANDBOX/there"
    export PASSWORD_STORE_DIR="$FOLIO_STORE_DIR"
}

# No store made, nothing left in TMPDIR, and the export's key never in the keyring.
left-clean() {
    [ ! -e "$FOLIO_STORE_DIR" ]
    [ -z "$(ls -A "$TMPDIR")" ]
    run gpg --list-keys "EnvFolio export"
    [ "$status" -ne 0 ]
}

@test "MANUAL: exec — from an export file" {
    make-export ; go-there
    run --separate-stderr "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 gh git \
        -- sh -c 'echo "$GH_USER|$GIT_EMAIL|${GH_TOKEN-unset}"' 3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = "shared-user|test@example.com|unset" ]
    [[ $stderr == *"left out 1 secret(s) under 'gh'"* ]] || false
    left-clean
}

@test "exec --from: --secrets loads secrets; --all and a namespace layer as from a store" {
    make-export ; go-there
    run --separate-stderr "$FOLIO" exec --from="$FILE" --file-passphrase-fd=3 --secrets gh \
        -- sh -c 'echo "$GH_USER|$GH_TOKEN"' 3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = "shared-user|shared-token" ]
    run --separate-stderr "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 --all --secrets @nawa \
        -- sh -c 'echo "$GH_USER|$GH_TOKEN|$GIT_EMAIL"' 3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = "nawa-user|nawa-token|test@example.com" ]
    left-clean
}

@test "exec --from: the unpacked export is gone before the command starts" {
    make-export ; go-there
    run --separate-stderr "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 -s gh \
        -- sh -c 'ls -A "$TMPDIR"; echo "count=$(ls -A "$TMPDIR" | wc -l | tr -d " ")"' 3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = "count=0" ]
}

@test "exec --from --names: shows the names, runs nothing; the file is still opened" {
    make-export ; go-there
    run --separate-stderr "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 --names --secrets gh @nawa \
        3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = "$(printf 'GH_TOKEN <- @nawa/gh/token(S)\nGH_USER  <- @nawa/gh/user(T)')" ]
    left-clean
}

@test "exec --from: a file locked to your key opens with no passphrase given" {
    make-export
    # Lock a second export to "there"'s key.
    GNUPGHOME="$SANDBOX/there-gnupg" gpg --batch --passphrase '' \
        --quick-generate-key "Server <server@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    GNUPGHOME="$SANDBOX/there-gnupg" gpg --armor --export server@example.com > "$SANDBOX/server.asc"
    "$FOLIO" export -o "$SANDBOX/to.folio" --secrets --to "$SANDBOX/server.asc" gh < /dev/null >/dev/null 2>&1
    go-there
    run --separate-stderr "$FOLIO" exec --from "$SANDBOX/to.folio" -s gh -- sh -c 'echo "$GH_TOKEN"' < /dev/null
    [ "$status" -eq 0 ]
    [ "$output" = "shared-token" ]
    left-clean
}

@test "exec --from: a wrong passphrase stops everything; the command does not run" {
    make-export ; go-there
    run --separate-stderr "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 gh \
        -- sh -c 'echo ran' 3< <(printf 'wrong pass\n')
    [ "$status" -eq 1 ]
    [ -z "$output" ]
    [[ $stderr == *"Opening $FILE failed."* ]] || false
    left-clean
}

@test "exec --from: an entry the export does not have is refused" {
    make-export ; go-there
    run --separate-stderr "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 VAR=nope \
        -- sh -c 'echo ran' 3< <(printf 'export pass\n')
    [ "$status" -eq 1 ]
    [ -z "$output" ]
    [[ $stderr == *"'nope' is not a text or secret in the export."* ]] || false
    left-clean
}

@test "exec --from: bad arguments are refused and run nothing" {
    make-export ; go-there
    run "$FOLIO" exec --from "$SANDBOX/missing.folio" gh -- sh -c 'echo ran'
    [ "$status" -eq 1 ]
    [[ $output == *"There is no file"* ]] || false
    run "$FOLIO" exec --from "$SANDBOX/no-store" gh -- sh -c 'echo ran'
    [ "$status" -eq 1 ]
    run "$FOLIO" exec --from gh -- sh -c 'echo ran'
    [ "$status" -eq 1 ]
    run "$FOLIO" exec --from "$FILE" --file-passphrase-fd 7 gh -- sh -c 'echo ran'
    [ "$status" -eq 1 ]
    [[ $output == *"no such file descriptor is open"* ]] || false
    run "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 gh -- sh -c 'echo ran' 3< /dev/null
    [ "$status" -eq 1 ]
    [[ $output == *"No passphrase on file descriptor 3."* ]] || false
    run "$FOLIO" exec --file-passphrase-fd 3 gh -- sh -c 'echo ran' 3< <(printf 'export pass\n')
    [ "$status" -eq 1 ]
    [[ $output == *"--file-passphrase-fd is for opening a --from file."* ]] || false
    [[ $output != *ran* ]] || false
    left-clean
}

@test "exec and shell --from <name>: the export of that name in FOLIO_FILE_DIR, subfolders too" {
    make-export ; go-there
    mkdir -p "$SANDBOX/exports/app2"
    cp "$FILE" "$SANDBOX/exports/app2/prod.folio"
    cp "$FILE" "$SANDBOX/exports/test.folio"
    export FOLIO_FILE_DIR="$SANDBOX/exports"
    run --separate-stderr "$FOLIO" exec --from test --file-passphrase-fd 3 gh -- sh -c 'echo "$GH_USER"' \
        3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = "shared-user" ]
    SHELL=/bin/sh run --separate-stderr "$FOLIO" shell --from app2/prod --file-passphrase-fd 3 @nawa \
        3< <(printf 'export pass\n') < <(printf 'echo "$GH_USER"\n')
    [ "$status" -eq 0 ]
    [ "$output" = "nawa-user" ]
    # A path ends in .folio, and is taken as written.
    cd "$SANDBOX"
    run --separate-stderr "$FOLIO" exec --from items.folio --file-passphrase-fd 3 gh -- sh -c 'echo "$GH_USER"' \
        3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = "shared-user" ]
    left-clean
}

@test "exec --from <name>: refused with no FOLIO_FILE_DIR, a missing one, or one not there" {
    make-export ; go-there
    run "$FOLIO" exec --from items gh -- sh -c 'echo ran'
    [ "$status" -eq 1 ]
    [[ $output == *"'items' does not end in .folio: give the file's path (items.folio), or set FOLIO_FILE_DIR"* ]] || false
    FOLIO_FILE_DIR="$SANDBOX/nowhere" run "$FOLIO" exec --from items gh -- sh -c 'echo ran'
    [ "$status" -eq 1 ]
    [[ $output == *"FOLIO_FILE_DIR: there is no folder $SANDBOX/nowhere."* ]] || false
    mkdir "$SANDBOX/exports"
    FOLIO_FILE_DIR="$SANDBOX/exports" run "$FOLIO" exec --from items gh -- sh -c 'echo ran'
    [ "$status" -eq 1 ]
    [[ $output == *"There is no file $SANDBOX/exports/items.folio."* ]] || false
    # A path with no .folio is not a name.
    FOLIO_FILE_DIR="$SANDBOX/exports" run "$FOLIO" exec --from "$SANDBOX/items" gh -- sh -c 'echo ran'
    [ "$status" -eq 1 ]
    [[ $output == *"so it is a name in FOLIO_FILE_DIR — and it is not one"* ]] || false
    [[ $output != *ran* ]] || false
    left-clean
}

@test "MANUAL: shell — from an export file" {
    make-export ; go-there
    SHELL=/bin/sh run --separate-stderr "$FOLIO" shell --from "$FILE" --file-passphrase-fd 3 --secrets gh @nawa \
        3< <(printf 'export pass\n') < <(printf 'echo "$FOLIO_SHELL|$GH_TOKEN|$GH_USER"\n')
    [ "$status" -eq 0 ]
    [ "$output" = "1|nawa-token|nawa-user" ]
    [ "$stderr" = "folio shell: loaded GH_TOKEN, GH_USER (texts: 1, secrets: 1). Type 'exit' to leave." ]
    left-clean
}

@test "exec --from --vars: the vars file takes its entries from the export" {
    make-export ; go-there
    printf '%s\n' "LOGIN=@{gh/user}" 'TOKEN=@{@nawa/gh/token:-none}' > "$SANDBOX/a.vars"
    run --separate-stderr "$FOLIO" exec -s --from "$FILE" --file-passphrase-fd 3 --vars "$SANDBOX/a.vars" \
        -- sh -c 'echo "$LOGIN|$TOKEN"' 3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = "shared-user|nawa-token" ]
    left-clean
}

# repack <dir> <file>: <dir>'s folio-export.txt, key.asc and store (those there) as an export
# <file>, locked with the passphrase "export pass".
repack() {
    local parts=() part
    for part in folio-export.txt key.asc store; do [[ ! -e $1/$part ]] || parts+=("$part"); done
    tar -czf - -C "$1" "${parts[@]}" \
        | gpg --batch --pinentry-mode loopback --passphrase 'export pass' --symmetric --output "$2"
}

@test "exec --from: a damaged export — no items, or a key file without the secret key — is refused" {
    make-export
    local good="$SANDBOX/good" bad="$SANDBOX/bad"
    mkdir -p "$good" && gpg --batch --pinentry-mode loopback --passphrase 'export pass' --decrypt "$FILE" 2>/dev/null \
        | tar -xzf - -C "$good"
    go-there
    # No items.
    rm -rf "$bad" && cp -R "$good" "$bad" && rm -rf "$bad/store"
    repack "$bad" "$SANDBOX/no-items.folio"
    run --separate-stderr "$FOLIO" exec --from "$SANDBOX/no-items.folio" --file-passphrase-fd 3 gh/user -- touch "$SANDBOX/ran" \
        3< <(printf 'export pass\n')
    [ "$status" -eq 1 ]
    [[ $stderr == *"has no key or no items in it."* ]] || false
    # The export's public key only, not its secret key.
    rm -rf "$bad" && cp -R "$good" "$bad" && mkdir -m 700 "$SANDBOX/k"
    GNUPGHOME="$SANDBOX/k" gpg --batch --quiet --import "$good/key.asc" 2>/dev/null
    GNUPGHOME="$SANDBOX/k" gpg --armor --export > "$bad/key.asc"
    GNUPGHOME="$SANDBOX/k" gpgconf --kill all
    repack "$bad" "$SANDBOX/no-secret.folio"
    run --separate-stderr "$FOLIO" exec --from "$SANDBOX/no-secret.folio" --file-passphrase-fd 3 gh/user -- touch "$SANDBOX/ran" \
        3< <(printf 'export pass\n')
    [ "$status" -eq 1 ]
    [[ $stderr == *"has no secret key"* ]] || false
    [ ! -e "$SANDBOX/ran" ]
    rm -rf "$good" "$bad"
    left-clean
}

@test "exec --from: a file others can write is refused before it is opened; import still takes it" {
    make-export ; go-there
    chmod 620 "$FILE"
    run --separate-stderr "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 gh \
        -- sh -c 'echo ran' 3< <(printf 'export pass\n')
    [ "$status" -eq 1 ]
    [ -z "$output" ]
    [[ $stderr == *"exec: other users can write $FILE, so it is not used"*"chmod 600 $FILE"* ]] || false
    chmod 602 "$FILE"
    run --separate-stderr "$FOLIO" show text --from "$FILE" --file-passphrase-fd 3 gh/user \
        3< <(printf 'export pass\n')
    [ "$status" -eq 1 ]
    [[ $stderr == *"show text: other users can write $FILE"* ]] || false
    # Readable by others is fine: the file is locked.
    chmod 644 "$FILE"
    run --separate-stderr "$FOLIO" exec --from "$FILE" --file-passphrase-fd 3 gh \
        -- sh -c 'echo "$GH_USER"' 3< <(printf 'export pass\n')
    [ "$status" -eq 0 ]
    [ "$output" = shared-user ]
    # import is not checked: a file on a drive shows as anyone's.
    chmod 666 "$FILE"
    gpg --batch --passphrase '' --quick-generate-key "There <there@example.com>" default default never 2>/dev/null
    run --separate-stderr "$FOLIO" import --all --key there@example.com --file-passphrase-fd 3 "$FILE" \
        3< <(printf 'export pass\n')
    [[ $stderr != *"so it is not used"* ]] || false
}

@test "check-from-file: an export file that is someone else's is refused, with how to copy it" {
    : > "$FILE"
    chmod 600 "$FILE"
    run bash -c 'source "$1"; is-own-file() { return 1; }; check-from-file exec "$2"' _ "$FOLIO" "$FILE"
    [ "$status" -eq 1 ]
    [[ $output == *"exec: $FILE is not yours, so it is not used: copy it into a folder of yours"* ]] || false
    [[ $output == *"chmod 600 ~/items.folio"* ]] || false
    run bash -c 'source "$1"; check-from-file exec "$2"' _ "$FOLIO" "$FILE"
    [ "$status" -eq 0 ]
}
