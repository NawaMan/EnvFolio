#!/usr/bin/env bats

# folio vars ls, through the real ./folio: only what is written, so no store and no GPG key.

setup() {
    SANDBOX=$(mktemp -d)
    export HOME="$SANDBOX/home"
    export GNUPGHOME="$SANDBOX/gnupg"
    export FOLIO_STORE_DIR="$SANDBOX/store"
    export XDG_STATE_HOME="$SANDBOX/state"
    export USER=sb-test-nobody
    mkdir -p "$HOME" && mkdir -m 700 "$GNUPGHOME"
    [[ $FOLIO_STORE_DIR == "$SANDBOX"/* && $GNUPGHOME == "$SANDBOX"/* ]]
    FOLIO="$BATS_TEST_DIRNAME/../../folio"
}

teardown() {
    rm -rf "$SANDBOX"
}

@test "MANUAL: vars ls — the items a vars file names" {
    cat > "$SANDBOX/app.vars" <<'V'
# What ./app needs.
LOG_LEVEL=info
DB_HOST=${DB_HOST:-localhost}
DB_URL=postgres://@{db/user}:@{db/password}@${DB_HOST}/app
DB_USER=@{db/user}
@{=api/token}
GH_TOKEN=@{gh/token:-@{gh/old-token}}
@{atlassian/*}
V
    run "$FOLIO" vars ls "$SANDBOX/app.vars"
    [ "$status" -eq 0 ]
    [ "$output" = "db/user
db/password
api/token
gh/token
gh/old-token
atlassian/*" ]
    [ ! -e "$FOLIO_STORE_DIR" ]
}

@test "vars ls: several files, each name once" {
    printf 'A=@{a}\nB=@{b}\n' > "$SANDBOX/one.vars"
    printf '@{b}\nC=@{c}\n' > "$SANDBOX/two.vars"
    run "$FOLIO" vars ls "$SANDBOX/one.vars" "$SANDBOX/two.vars"
    [ "$status" -eq 0 ]
    [ "$output" = "a
b
c" ]
}

@test "vars ls: a file with no item lists nothing" {
    printf 'A=1\nB=${HOME}\n' > "$SANDBOX/none.vars"
    run "$FOLIO" vars ls "$SANDBOX/none.vars"
    [ "$status" -eq 0 ]
    [ -z "$output" ]
}

@test "vars ls: a mistake stops it, saying where; a missing file too" {
    printf 'A=@{a}\nX=$(whoami)\n' > "$SANDBOX/bad.vars"
    run "$FOLIO" vars ls "$SANDBOX/bad.vars"
    [ "$status" -eq 1 ]
    [[ $output == *"vars ls: $SANDBOX/bad.vars:2:"* ]] || false
    run "$FOLIO" vars ls "$SANDBOX/missing.vars"
    [ "$status" -eq 1 ]
    [[ $output == *"cannot read the vars file"* ]] || false
    run "$FOLIO" vars ls
    [ "$status" -eq 1 ]
    [[ $output == *"Usage: folio vars ls <file>..."* ]] || false
}

@test "vars ls --help: works without a store" {
    run "$FOLIO" vars ls --help
    [ "$status" -eq 0 ]
    [[ $output == "Usage: folio vars ls <file>..."* ]] || false
    run "$FOLIO" help vars ls
    [ "$status" -eq 0 ]
    [[ $output == "Usage: folio vars ls <file>..."* ]] || false
}
