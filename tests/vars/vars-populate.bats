#!/usr/bin/env bats

# folio vars populate, through the real ./folio, against a throwaway GPG home and store. The answers
# come on stdin, a line each, as at the terminal: the choice, then the value (a secret twice).

setup() {
    SANDBOX=$(mktemp -d)
    export HOME="$SANDBOX/home"
    export GIT_CONFIG_GLOBAL="$SANDBOX/no-gitconfig"
    export GIT_CONFIG_NOSYSTEM=1
    export GNUPGHOME="$SANDBOX/gnupg"
    export FOLIO_STORE_DIR="$SANDBOX/store"
    export PASSWORD_STORE_DIR="$FOLIO_STORE_DIR"
    export XDG_STATE_HOME="$SANDBOX/state"
    export USER=sb-test-nobody
    mkdir -p "$HOME" && mkdir -m 700 "$GNUPGHOME"
    [[ $FOLIO_STORE_DIR == "$SANDBOX"/* && $GNUPGHOME == "$SANDBOX"/* ]]
    FOLIO="$BATS_TEST_DIRNAME/../../folio"
    cat > "$SANDBOX/app.vars" <<'V'
LOG_LEVEL=info
DB_USER=@{db/user}
DB_PASSWORD=@{db/password}
@{=api/token}
@{atlassian/*}
V
}

teardown() {
    gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# A ready store, encrypted to (and signing with) a throwaway no-passphrase key.
make-store() {
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
}

@test "MANUAL: vars populate — add what is missing" {
    make-store
    run "$FOLIO" vars populate "$SANDBOX/app.vars" < <(printf '1\napp\n2\nhunter2\nhunter2\n3\n')
    [ "$status" -eq 0 ]
    [[ $output == *"db/user is not in the store."* ]] || false
    [[ $output == *"What is db/user?"* ]] || false
    [[ $output == *"api/token is not in the store (optional: it has a fallback, is one, or is an @{=…})."* ]] || false
    [[ $output == *"✓ Added: 2 (texts: 1, secrets: 1)"* ]] || false
    [[ $output == *"✓ Already in the store: 0"* ]] || false
    [[ $output == *"✓ Skipped: 1"* ]] || false
    [[ $output == *"Not asked about (a folder: the names under it are not in the file): atlassian/*"* ]] || false
    [[ $output != *hunter2* ]] || false
    [ "$("$FOLIO" show text db/user)" = "app" ]
    [ "$("$FOLIO" show secret db/password)" = "hunter2" ]
    [ ! -e "$FOLIO_STORE_DIR/api/token.txt" ]
    [ ! -e "$FOLIO_STORE_DIR/api/token.gpg" ]
}

@test "vars populate: what is in the store is left as it is, and not asked about" {
    make-store
    "$FOLIO" insert text -t "jane" db/user < /dev/null >/dev/null
    run "$FOLIO" vars populate "$SANDBOX/app.vars" < <(printf '2\ns3cr3t\ns3cr3t\n1\nghp_DEMO\n')
    [ "$status" -eq 0 ]
    [[ $output != *"What is db/user?"* ]] || false
    [[ $output == *"✓ Added: 2 (texts: 1, secrets: 1)"* ]] || false
    [[ $output == *"✓ Already in the store: 1"* ]] || false
    [ "$("$FOLIO" show text db/user)" = "jane" ]
    [ "$("$FOLIO" show text api/token)" = "ghp_DEMO" ]
    # Again: nothing left to ask.
    run "$FOLIO" vars populate "$SANDBOX/app.vars" < /dev/null
    [ "$status" -eq 0 ]
    [[ $output == *"✓ Added: 0 (texts: 0, secrets: 0)"* ]] || false
    [[ $output == *"✓ Already in the store: 3"* ]] || false
}

@test "vars populate: cancelled part way, what was added stays" {
    make-store
    run "$FOLIO" vars populate "$SANDBOX/app.vars" < <(printf '1\napp\n')
    [ "$status" -eq 1 ]
    [[ $output == *"Cancelled."* ]] || false
    [ "$("$FOLIO" show text db/user)" = "app" ]
    [ ! -e "$FOLIO_STORE_DIR/db/password.gpg" ]
}

@test "vars populate: a secret typed differently the second time is not added, and stops it" {
    make-store
    run "$FOLIO" vars populate "$SANDBOX/app.vars" < <(printf '3\n2\none\ntwo\n')
    [ "$status" -ne 0 ]
    [ ! -e "$FOLIO_STORE_DIR/db/password.gpg" ]
}

@test "vars populate: needs a store; a mistake in the file stops it first" {
    run "$FOLIO" vars populate "$SANDBOX/app.vars" < /dev/null
    [ "$status" -eq 1 ]
    [[ $output == *"No ready Folio store"* ]] || false
    printf 'X=$(whoami)\n' > "$SANDBOX/bad.vars"
    run "$FOLIO" vars populate "$SANDBOX/bad.vars" < /dev/null
    [ "$status" -eq 1 ]
    [[ $output == *"vars populate: $SANDBOX/bad.vars:1:"* ]] || false
    run "$FOLIO" vars populate
    [ "$status" -eq 1 ]
    [[ $output == *"Usage: folio vars populate <file>..."* ]] || false
}

@test "vars populate --help: works without a store" {
    run "$FOLIO" vars populate --help
    [ "$status" -eq 0 ]
    [[ $output == "Usage: folio vars populate <file>..."* ]] || false
}
