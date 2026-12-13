#!/usr/bin/env bats

# tools/x-ray.sh, against a throwaway store, backup and exports: it tells how each is locked and
# what it holds, and never shows a secret value or a text's contents.

setup() {
    SANDBOX=$(mktemp -d)
    export HOME="$SANDBOX/home"
    export GIT_CONFIG_GLOBAL="$SANDBOX/no-gitconfig"
    export GIT_CONFIG_NOSYSTEM=1
    unset GIT_AUTHOR_NAME GIT_AUTHOR_EMAIL GIT_COMMITTER_NAME GIT_COMMITTER_EMAIL EMAIL
    export GNUPGHOME="$SANDBOX/gnupg"
    export FOLIO_STORE_DIR="$SANDBOX/store"
    export PASSWORD_STORE_DIR="$FOLIO_STORE_DIR"
    export XDG_STATE_HOME="$SANDBOX/state"
    export TMPDIR="$SANDBOX/tmp"
    export USER=sb-test-nobody
    mkdir -p "$HOME" "$TMPDIR" "$SANDBOX/out" && mkdir -m 700 "$GNUPGHOME" "$SANDBOX/there"
    [[ $FOLIO_STORE_DIR == "$SANDBOX"/* && $GNUPGHOME == "$SANDBOX"/* ]]
    FOLIO="$BATS_TEST_DIRNAME/../../folio"
    XRAY="$BATS_TEST_DIRNAME/../../tools/x-ray.sh"

    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
    "$FOLIO" insert text -t "VISIBLE-TEXT" web/home < /dev/null >/dev/null
    "$FOLIO" insert secret web/github < <(printf 'TOPSECRET\nTOPSECRET\n') >/dev/null
}

teardown() {
    gpgconf --kill all 2>/dev/null || true
    GNUPGHOME="$SANDBOX/there" gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# Nothing secret on screen, and nothing left behind.
shows-nothing-secret() {
    [[ $output != *TOPSECRET* && $output != *VISIBLE-TEXT* ]]
    [ -z "$(ls -A "$TMPDIR")" ]
}

@test "x-ray: a store folder — each secret's key, each text's signer, never a value" {
    run "$XRAY" "$FOLIO_STORE_DIR"
    [ "$status" -eq 0 ]
    [[ $output == *"(S)web/github"*"encrypted to "*"Test User <test@example.com>"* ]] || false
    [[ $output == *"(T)web/home"*"signed by "*"Test User <test@example.com>"*", verifies"* ]] || false
    shows-nothing-secret
}

@test "x-ray: a changed text does not verify" {
    echo "changed" > "$FOLIO_STORE_DIR/web/home.txt"
    run "$XRAY" "$FOLIO_STORE_DIR/web/home.txt.sig"
    [ "$status" -eq 0 ]
    [[ $output == *"DOES NOT VERIFY"* ]] || false
}

@test "x-ray: a backup — manifest, key, store" {
    "$FOLIO" backup "$SANDBOX/out" >/dev/null 2>&1
    run "$XRAY" "$SANDBOX"/out/*--folio.tar.gz
    [ "$status" -eq 0 ]
    [[ $output == *"folio-backup 1"* && $output == *"key.asc (a secret key; not shown)"* ]] || false
    [[ $output == *"(S)web/github"* && $output == *", verifies"* ]] || false
    [[ $output != *"BEGIN PGP"* ]] || false
    shows-nothing-secret
}

@test "x-ray: an export with a passphrase — locked, not opened without --open" {
    "$FOLIO" export -o "$SANDBOX/out/pw.folio" --file-passphrase-stdin web < <(printf 'p\n') >/dev/null 2>&1
    run "$XRAY" "$SANDBOX/out/pw.folio"
    [ "$status" -eq 0 ]
    [[ $output == *"locked with a passphrase (AES256)"* && $output == *"--open to unlock it"* ]] || false
    [[ $output != *"folio-export 1"* ]] || false
    shows-nothing-secret
}

@test "x-ray: an export locked --to the server — opened there, with the export's own key inside" {
    GNUPGHOME="$SANDBOX/there" gpg --batch --passphrase '' \
        --quick-generate-key "Server <server@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    GNUPGHOME="$SANDBOX/there" gpg --armor --export server@example.com > "$SANDBOX/server.asc"
    "$FOLIO" export -o "$SANDBOX/out/to.folio" --secrets --to "$SANDBOX/server.asc" web < /dev/null >/dev/null 2>&1
    GNUPGHOME="$SANDBOX/there" run "$XRAY" --open "$SANDBOX/out/to.folio"
    [ "$status" -eq 0 ]
    [[ $output == *"encrypted to "*"Server <server@example.com>"* && $output == *"folio-export 1"* ]] || false
    [[ $output == *"(S)web/github"*"encrypted to "*"EnvFolio export "* ]] || false
    [[ $output == *"(T)web/home"*"EnvFolio export "*", verifies"* ]] || false
    shows-nothing-secret
    # Here, without the server's key, it cannot be opened.
    run "$XRAY" --open "$SANDBOX/out/to.folio"
    [ "$status" -eq 1 ]
    [[ $output == *"could not unlock it"* ]] || false
}

@test "x-ray: no file, an unknown kind, an unknown option" {
    run "$XRAY" "$SANDBOX/nope.gpg"
    [ "$status" -eq 1 ]
    [[ $output == *"no such file"* ]] || false
    echo hi > "$SANDBOX/x.zip"
    run "$XRAY" "$SANDBOX/x.zip"
    [ "$status" -eq 1 ]
    [[ $output == *"not a file x-ray knows"* ]] || false
    run "$XRAY" --nope
    [ "$status" -eq 1 ]
    run "$XRAY"
    [ "$status" -eq 1 ]
    [[ $output == *"Usage: tools/x-ray.sh"* ]] || false
}
