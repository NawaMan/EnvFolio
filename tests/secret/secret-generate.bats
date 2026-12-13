#!/usr/bin/env bats

bats_require_minimum_version 1.5.0    # run --separate-stderr

# folio generate secret, through the real ./folio, against a throwaway GPG home and store.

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
    # pass's clear-the-clipboard sleeper: on Linux named after our own fake display only; on macOS
    # named per user. Either way it is stopped and given a moment to restore into the fake
    # clipboard, which is in $SANDBOX: removing it meanwhile fails ("Directory not empty").
    if [[ -n ${CLIPBOARD:-} && $(uname -s) == Darwin ]]; then
        pkill -f "^password store sleep for user $(id -u)" 2>/dev/null && sleep 1 || true
    elif [[ -n ${CLIPBOARD:-} ]]; then
        pkill -f "^password store sleep on display $DISPLAY" 2>/dev/null && sleep 1 || true
    fi
    gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# A ready store, encrypted to a throwaway no-passphrase key, holding web/github and mail/work.
make-store() {
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
    "$FOLIO" insert secret -m web/github < <(printf 's3cr3t\nuser: jane\n') >/dev/null
    "$FOLIO" insert secret -m mail/work  < <(printf 'other\n')              >/dev/null
}

# A stand-in xclip (Linux) and pbcopy/pbpaste (macOS) whose clipboard is a sandbox file, so -c
# never touches a real clipboard.
fake-clipboard() {
    CLIPBOARD="$SANDBOX/clipboard"
    mkdir -p "$SANDBOX/bin"
    cat > "$SANDBOX/bin/xclip" <<EOF
#!/usr/bin/env bash
if [[ " \$* " == *" -o "* ]]; then cat "$CLIPBOARD" 2>/dev/null; else cat > "$CLIPBOARD"; fi
EOF
    printf '#!/usr/bin/env bash\ncat > "%s"\n'             "$CLIPBOARD" > "$SANDBOX/bin/pbcopy"
    printf '#!/usr/bin/env bash\ncat "%s" 2>/dev/null; :\n' "$CLIPBOARD" > "$SANDBOX/bin/pbpaste"
    chmod +x "$SANDBOX/bin/xclip" "$SANDBOX/bin/pbcopy" "$SANDBOX/bin/pbpaste"
    export PATH="$SANDBOX/bin:$PATH"
    export DISPLAY=":folio-test-$$"
    unset WAYLAND_DISPLAY
    export PASSWORD_STORE_CLIP_TIME=60
}

@test "MANUAL: generate secret — generate a secret" {
    make-store
    run "$FOLIO" generate secret -n api 12 < /dev/null
    [ "$status" -eq 0 ]
    local value ; value=$(pass show api)
    [[ $value =~ ^[A-Za-z0-9]{12}$ ]] || false
    [[ $output == *"$value"* ]] || false
}

@test "generate secret: only the value on stdout, the heading on stderr; -q leaves the heading out" {
    make-store
    run --separate-stderr "$FOLIO" generate secret -n api 12 < /dev/null
    [ "$status" -eq 0 ]
    [ "$output" = "$(pass show api)" ]
    [ "$stderr" = "The generated secret for api is:" ]
    run --separate-stderr "$FOLIO" --quiet generate secret -f api < /dev/null
    [ "$status" -eq 0 ]
    [ "$output" = "$(pass show api)" ]
    [ -z "$stderr" ]
}

@test "generate secret: the set comes from PASSWORD_STORE_CHARACTER_SET, as pass generate's" {
    make-store
    PASSWORD_STORE_CHARACTER_SET='ab' "$FOLIO" generate secret api 40 < /dev/null >/dev/null
    [[ $(pass show api) =~ ^[ab]{40}$ ]] || false
}

@test "generate secret: 25 characters by default" {
    make-store
    "$FOLIO" generate secret api < /dev/null >/dev/null
    [ "$(pass show api | wc -c | tr -d ' ')" -eq 26 ]
}

@test "MANUAL: generate secret — copy to the clipboard" {
    make-store
    fake-clipboard
    run "$FOLIO" generate secret -c api < /dev/null
    [ "$status" -eq 0 ]
    [[ $output == *"Copied api to clipboard"* ]] || false
    [[ $output != *"$(pass show api)"* ]] || false
    [ "$(cat "$CLIPBOARD")" = "$(pass show api)" ]
}

@test "generate secret: --in-place keeps the other lines" {
    make-store
    run "$FOLIO" generate secret -i web/github < /dev/null
    [ "$status" -eq 0 ]
    [ "$(pass show web/github | head -1)" != "s3cr3t" ]
    [ "$(pass show web/github | tail -1)" = "user: jane" ]
}

@test "generate secret: --qrcode is refused, in any spelling" {
    make-store
    local arg
    # -q alone is folio --quiet (taken before pass sees it); in -nq it is still refused.
    for arg in --qrcode -nq; do
        run "$FOLIO" generate secret "$arg" api < /dev/null
        [ "$status" -eq 1 ]
        [[ $output == *"--qrcode is not offered"* ]] || false
    done
    [ ! -e "$FOLIO_STORE_DIR/api.gpg" ]
}

@test "generate secret --help: works without a store" {
    run "$FOLIO" generate secret --help
    [ "$status" -eq 0 ]
    [[ $output == *"Usage: folio generate secret"* ]] || false
    [ ! -e "$FOLIO_STORE_DIR" ]
    run "$FOLIO" help generate secret
    [ "$status" -eq 0 ]
    [[ $output == *"Usage: folio generate secret"* ]] || false
}

@test "generate secret: no store fails and creates nothing" {
    run "$FOLIO" generate secret web/github x < /dev/null
    [ "$status" -eq 1 ]
    [[ $output == *"No ready Folio store"*"folio init"* ]] || false
    [ ! -e "$FOLIO_STORE_DIR" ]
}
