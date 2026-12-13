#!/usr/bin/env bats

# folio edit text, through the real ./folio, against a throwaway GPG home and store.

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
}

teardown() {
    gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# A ready store holding text web/user.
make-store() {
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
    "$FOLIO" insert text -t jane web/user < /dev/null
}

# An $EDITOR that writes <text> into the file it is given, and notes that it ran.
fake-editor() {
    # shellcheck disable=SC2016  # $1 is the editor script's own argument
    printf '#!/bin/sh\ntouch "%s/editor-ran"\nprintf "%%s\\n" "%s" > "$1"\n' "$SANDBOX" "$1" > "$SANDBOX/editor"
    chmod +x "$SANDBOX/editor"
    export EDITOR="$SANDBOX/editor"
}

@test "MANUAL: edit text — edit a text" {
    make-store
    fake-editor "jane doe"
    run "$FOLIO" edit text web/user
    [ "$status" -eq 0 ]
    [ "$("$FOLIO" show text web/user)" = "jane doe" ]
    [ "$(git -C "$FOLIO_STORE_DIR" log -1 --format=%s)" = "Edit text for web/user using $EDITOR." ]
    [ -z "$(git -C "$FOLIO_STORE_DIR" status --porcelain)" ]
}

@test "edit text: the editor gets the current text" {
    make-store
    # shellcheck disable=SC2016  # $1 is the editor script's own argument
    printf '#!/bin/sh\ncp "$1" "%s/seen"\n' "$SANDBOX" > "$SANDBOX/editor"
    chmod +x "$SANDBOX/editor"
    EDITOR="$SANDBOX/editor" run "$FOLIO" edit text web/user
    [ "$(cat "$SANDBOX/seen")" = "jane" ]
}

@test "edit text: a new name adds the text" {
    make-store
    fake-editor "fresh"
    run "$FOLIO" edit text new/one
    [ "$status" -eq 0 ]
    [ "$("$FOLIO" show text new/one)" = "fresh" ]
    [ "$(git -C "$FOLIO_STORE_DIR" log -1 --format=%s)" = "Add text for new/one using $EDITOR." ]
}

@test "edit text: an unchanged text is not saved again" {
    make-store
    local before ; before=$(git -C "$FOLIO_STORE_DIR" rev-parse HEAD)
    EDITOR=true run "$FOLIO" edit text web/user
    [ "$status" -eq 1 ]
    [[ $output == *"Text unchanged."* ]] || false
    [ "$(git -C "$FOLIO_STORE_DIR" rev-parse HEAD)" = "$before" ]
}

@test "edit text: a new name not saved in the editor adds nothing" {
    make-store
    EDITOR=true run "$FOLIO" edit text new/one
    [ "$status" -eq 1 ]
    [[ $output == *"Text not saved."* ]] || false
    [ ! -e "$FOLIO_STORE_DIR/new/one.txt" ]
}

@test "edit text: a text changed outside Folio is not opened or re-signed" {
    make-store
    fake-editor "whatever"
    printf 'mallory\n' > "$FOLIO_STORE_DIR/web/user.txt"
    run "$FOLIO" edit text web/user
    [ "$status" -eq 1 ]
    [[ $output == *"does not verify with the store's key"* ]] || false
    [ ! -e "$SANDBOX/editor-ran" ]
    [ "$(cat "$FOLIO_STORE_DIR/web/user.txt")" = "mallory" ]
}

@test "edit text: the temporary copy is removed" {
    make-store
    export TMPDIR="$SANDBOX/tmp" ; mkdir "$TMPDIR"
    fake-editor "jane doe"
    run "$FOLIO" edit text web/user
    [ "$status" -eq 0 ]
    [ -z "$(ls -A "$TMPDIR")" ]
}

@test "edit text: a name leaving the store, or bad arguments, are refused" {
    make-store
    fake-editor "x"
    local name
    for name in ../out a/../../out -c; do
        run "$FOLIO" edit text "$name"
        [ "$status" -eq 1 ]
        [[ $output == *"is not a valid name"* ]] || false
    done
    [ ! -e "$SANDBOX/editor-ran" ]
    run "$FOLIO" edit text a b
    [ "$status" -eq 1 ]
    [[ $output == *"Usage: folio edit text"* ]] || false
}

@test "edit text: no store fails and creates nothing" {
    fake-editor "x"
    run "$FOLIO" edit text web/user
    [ "$status" -eq 1 ]
    [[ $output == *"No ready Folio store"*"folio init"* ]] || false
    [ ! -e "$FOLIO_STORE_DIR" ]
}

@test "edit text --help: works without a store" {
    run "$FOLIO" edit text --help
    [ "$status" -eq 0 ]
    [[ $output == *"Usage: folio edit text"* ]] || false
    run "$FOLIO" help edit text
    [ "$status" -eq 0 ]
    [[ $output == *"Usage: folio edit text"* ]] || false
    [ ! -e "$FOLIO_STORE_DIR" ]
}
