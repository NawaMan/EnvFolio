#!/usr/bin/env bats

# Backups and exports of a post-quantum key: the note in backup's and export's summary, and the
# refusal of restore, import and --from when this gpg cannot open them. The booth's gpg cannot make
# a post-quantum key, so has-pqc-key and gpg-has-pqc are faked as functions where one is needed;
# everything else is real, against a throwaway GPG home and store.

setup() {
    SANDBOX=$(mktemp -d)
    export HOME="$SANDBOX/home"
    export GIT_CONFIG_GLOBAL="$SANDBOX/no-gitconfig"
    export GIT_CONFIG_NOSYSTEM=1
    unset GIT_AUTHOR_NAME GIT_AUTHOR_EMAIL GIT_COMMITTER_NAME GIT_COMMITTER_EMAIL EMAIL
    export GNUPGHOME="$SANDBOX/gnupg"
    export FOLIO_STORE_DIR="$SANDBOX/store"
    export XDG_STATE_HOME="$SANDBOX/state"
    export USER=sb-test-nobody
    mkdir -p "$HOME" "$SANDBOX/out" && mkdir -m 700 "$GNUPGHOME"

    # shellcheck source=SCRIPTDIR/../../folio
    source "$BATS_TEST_DIRNAME/../../folio"
    [[ $STORE_PATH == "$SANDBOX"/* && $PASSWORD_STORE_DIR == "$SANDBOX"/* && $GNUPGHOME == "$SANDBOX"/* ]]
}

teardown() {
    gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# A ready store with a secret, encrypted to a throwaway no-passphrase key.
make-store() {
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    Init --key test@example.com < /dev/null >/dev/null 2>&1
    printf 's3cr3t\ns3cr3t\n' | pass insert web/github >/dev/null
}

# fake-packets <line>...: gpg --list-packets prints these lines.
fake-packets() {
    printf '%s\n' "$@" > "$SANDBOX/packets"
    eval "gpg() { cat '$SANDBOX/packets' ; }"
}

# Fake: the files are post-quantum, and this gpg cannot open them.
# shellcheck disable=SC2317  # called by the command under test
old-gpg-meets-pqc() {
    has-pqc-key() { return 0; }
    gpg-has-pqc() { return 1; }
    gpg-version() { echo 2.4.4; }
}

@test "has-pqc-key: a key whose subkey is Kyber (algo 8)" {
    fake-packets ':secret key packet:' $'\tversion 4, algo 19, created 1, expires 0' \
                 ':secret sub key packet:' $'\tversion 5, algo 8, created 1, expires 0, pkbytes 1265'
    has-pqc-key "$SANDBOX/any"
}

@test "has-pqc-key: a file locked to a Kyber key" {
    fake-packets ':pubkey enc packet: version 3, algo 8, keyid 92DB6B60C67A6212'
    has-pqc-key "$SANDBOX/any"
}

@test "has-pqc-key: no for a classical key, a file locked to one, or a passphrase" {
    fake-packets ':secret key packet:' $'\tversion 4, algo 22, created 1, expires 0' \
                 ':secret sub key packet:' $'\tversion 4, algo 18, created 1, expires 0'
    run has-pqc-key "$SANDBOX/any"
    [ "$status" -ne 0 ]
    fake-packets ':pubkey enc packet: version 3, algo 18, keyid 1234567890ABCDEF'
    run has-pqc-key "$SANDBOX/any"
    [ "$status" -ne 0 ]
    fake-packets ':symkey enc packet: version 4, cipher 9, aead 0, s2k 3, hash 2'
    run has-pqc-key "$SANDBOX/any"
    [ "$status" -ne 0 ]
}

@test "has-pqc-key: no for a real classical key" {
    make-store
    gpg --armor --export-secret-keys test@example.com > "$SANDBOX/key.asc"
    run has-pqc-key "$SANDBOX/key.asc"
    [ "$status" -ne 0 ]
}

@test "backup: a post-quantum key — the summary says restoring needs gpg 2.5.21 or later" {
    make-store
    # shellcheck disable=SC2317  # called by Backup
    has-pqc-key() { return 0; }
    run Backup "$SANDBOX/out"
    [ "$status" -eq 0 ]
    [[ $output == *"That needs the key's passphrase, and gpg 2.5.21 or later (the key is post-quantum)."* ]] || false
}

@test "backup: a classical key — no word of it" {
    make-store
    run Backup "$SANDBOX/out"
    [ "$status" -eq 0 ]
    [[ $output == *"That needs the key's passphrase."* ]] || false
    [[ $output != *"ost-quantum"* ]] || false
}

@test "restore: a post-quantum backup on a gpg that cannot use it — refused, nothing changed" {
    make-store
    # In run: Backup's EXIT trap would take the place of bats' own.
    run Backup "$SANDBOX/out"
    [ "$status" -eq 0 ]
    local file=("$SANDBOX"/out/*)
    gpgconf --kill all
    rm -rf "$FOLIO_STORE_DIR" "$GNUPGHOME" && mkdir -m 700 "$GNUPGHOME"
    old-gpg-meets-pqc
    run Restore "${file[0]}"
    [ "$status" -eq 1 ]
    [[ $output == *"This backup's key is post-quantum: restoring it needs gpg 2.5.21 or later (this one is 2.4.4). Nothing changed."*"EnvFolio#updating-gpg-for-post-quantum-keys"* ]] || false
    [ ! -e "$FOLIO_STORE_DIR" ]
    [ -z "$(gpg --list-secret-keys 2>/dev/null)" ]
    [ -z "$(find "$SANDBOX" -maxdepth 1 -name '.folio-restore.*')" ]
}

@test "export: --to a post-quantum key — the summary says opening needs gpg 2.5.21 or later" {
    make-store
    key-kind() { echo "post-quantum (ky768_bp256)"; }
    run Export --secrets --to test@example.com -o "$SANDBOX/out/to-me.folio" web/github < /dev/null
    [ "$status" -eq 0 ]
    [[ $output == *"That needs the secret key of Test User <test@example.com>, and gpg 2.5.21 or later (the key is post-quantum)."* ]] || false
}

@test "export: --to a classical key — no word of it" {
    make-store
    run Export --secrets --to test@example.com -o "$SANDBOX/out/to-me.folio" web/github < /dev/null
    [ "$status" -eq 0 ]
    [[ $output == *"That needs the secret key of Test User <test@example.com>."* ]] || false
}

@test "import and --from: a file locked to a post-quantum key on a gpg that cannot use it — refused" {
    make-store
    run Export --secrets --to test@example.com -o "$SANDBOX/out/to-me.folio" web/github < /dev/null
    [ "$status" -eq 0 ]
    old-gpg-meets-pqc
    run Import --all "$SANDBOX/out/to-me.folio" < /dev/null
    [ "$status" -eq 1 ]
    [[ $output == *"to-me.folio is locked to a post-quantum key: opening it needs gpg 2.5.21 or later (this one is 2.4.4)."*"EnvFolio#updating-gpg-for-post-quantum-keys"* ]] || false
    run Exec --secrets --from "$SANDBOX/out/to-me.folio" web/github -- true
    [ "$status" -eq 1 ]
    [[ $output == *"is locked to a post-quantum key"*"#updating-gpg-for-post-quantum-keys"* ]] || false
}

@test "import and --from: a gpg that cannot use the export's key (T8469) — refused, nothing changed" {
    make-store
    run Export --secrets --file-passphrase-fd 3 -o "$SANDBOX/out/items.folio" web/github < /dev/null 3< <(printf 'x\n')
    [ "$status" -eq 0 ]
    # Fake: this gpg imports the export's key, then cannot decrypt with it.
    # shellcheck disable=SC2317  # called by the command under test
    can-use-imported-key() { return 1; }
    # shellcheck disable=SC2317  # called by the command under test
    gpg-version() { echo 2.5.24; }
    local there="$SANDBOX/there"
    FOLIO_STORE_DIR=$there STORE_PATH=$there PASSWORD_STORE_DIR=$there \
        run Import --all --key test@example.com --file-passphrase-fd 3 "$SANDBOX/out/items.folio" < /dev/null 3< <(printf 'x\n')
    [ "$status" -eq 1 ]
    [[ $output == *"This gpg (2.5.24) cannot use the key in $SANDBOX/out/items.folio"*"made before Folio 1.1.0"*"https://dev.gnupg.org/T8469"*"Export it again with this Folio"*"Nothing changed."* ]] || false
    [ ! -e "$there" ]
    run Exec --secrets --from "$SANDBOX/out/items.folio" --file-passphrase-fd 3 web/github -- true 3< <(printf 'x\n')
    [ "$status" -eq 1 ]
    [[ $output == *"cannot use the key in"*"T8469"* ]] || false
}

@test "export: the export's own key is one RSA key that signs and encrypts, not cv25519 (some gpg builds cannot use one just imported)" {
    make-store
    run Export --secrets --file-passphrase-fd 3 -o "$SANDBOX/out/items.folio" web/github < /dev/null 3< <(printf 'x\n')
    [ "$status" -eq 0 ]
    mkdir "$SANDBOX/x"
    gpg --batch --pinentry-mode loopback --passphrase x --decrypt "$SANDBOX/out/items.folio" 2>/dev/null | tar -xzf - -C "$SANDBOX/x"
    run gpg --list-packets "$SANDBOX/x/key.asc"
    [[ $output == *":secret key packet:"*"algo 1,"* ]] || false
    [[ $output != *":secret sub key packet:"* && $output != *"algo 18,"* ]] || false
}

@test "can-use-imported-key: yes for a key this gpg imported and can use" {
    make-store
    run Export --secrets --file-passphrase-fd 3 -o "$SANDBOX/out/items.folio" web/github < /dev/null 3< <(printf 'x\n')
    [ "$status" -eq 0 ]
    # open-export runs it on the export's key; it gets this far only when it says yes.
    run Exec --secrets --from "$SANDBOX/out/items.folio" --file-passphrase-fd 3 web/github -- true 3< <(printf 'x\n')
    [ "$status" -eq 0 ]
}

@test "export: a gpg that cannot make a post-quantum key — the key's kind is not asked" {
    make-store
    # shellcheck disable=SC2317  # called by Export
    gpg-has-pqc() { return 1; }
    run Export --secrets --file-passphrase-fd 3 web/github < <(printf '%s\n' "$SANDBOX/out/items.folio" "") 3< <(printf 'x\n')
    [ "$status" -eq 0 ]
    [[ $output != *"Which kind of key"* && $output == *"Key type: Classical — RSA-3072"* ]] || false
}

@test "import and --from: an export whose own key is post-quantum, on a gpg that cannot use it — refused" {
    make-store
    run Export --secrets --file-passphrase-fd 3 -o "$SANDBOX/out/items.folio" web/github < /dev/null 3< <(printf 'x\n')
    [ "$status" -eq 0 ]
    # Fake: only the export's key.asc is post-quantum (the file is locked with a passphrase).
    # shellcheck disable=SC2317  # called by the command under test
    has-pqc-key() { [[ $1 == */key.asc ]]; }
    # shellcheck disable=SC2317  # called by the command under test
    gpg-has-pqc() { return 1; }
    # shellcheck disable=SC2317  # called by the command under test
    gpg-version() { echo 2.4.4; }
    local there="$SANDBOX/there"
    FOLIO_STORE_DIR=$there STORE_PATH=$there PASSWORD_STORE_DIR=$there \
        run Import --all --key test@example.com --file-passphrase-fd 3 "$SANDBOX/out/items.folio" < /dev/null 3< <(printf 'x\n')
    [ "$status" -eq 1 ]
    [[ $output == *"The key in $SANDBOX/out/items.folio is post-quantum: opening it needs gpg 2.5.21 or later (this one is 2.4.4)."*"#updating-gpg-for-post-quantum-keys"* ]] || false
    [ ! -e "$there" ]
    run Exec --secrets --from "$SANDBOX/out/items.folio" --file-passphrase-fd 3 web/github -- true 3< <(printf 'x\n')
    [ "$status" -eq 1 ]
    [[ $output == *"is post-quantum: opening it needs gpg 2.5.21 or later"* ]] || false
}
