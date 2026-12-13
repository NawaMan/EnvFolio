#!/usr/bin/env bats

# folio exec --restart / --restart-on-failure / --restart-delay, through the real ./folio, against
# a throwaway GPG home and store.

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
    export USER=sb-test-nobody
    mkdir -p "$HOME" && mkdir -m 700 "$GNUPGHOME"
    [[ $FOLIO_STORE_DIR == "$SANDBOX"/* && $GNUPGHOME == "$SANDBOX"/* ]]
    FOLIO="$BATS_TEST_DIRNAME/../../folio"
    # What each run of the command writes, one line a run.
    export RUNS="$SANDBOX/runs"
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
    "$FOLIO" insert text -t "shared-user" gh/user < /dev/null
    "$FOLIO" insert secret -m gh/token < <(printf 'shared-token\n') >/dev/null
}

teardown() {
    [[ -z ${FOLIO_PID:-} ]] || kill -TERM "$FOLIO_PID" 2>/dev/null || true
    gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# wait-for-file <file>: until it is there (at most 10 seconds).
wait-for-file() {
    local i
    for (( i = 0; i < 100; i++ )); do [[ -s $1 ]] && return 0 ; sleep 0.1 ; done
    return 1
}

@test "exec --restart: runs again after each exit, 0 too, with the same values; a TERM stops it" {
    # The third run stops Folio (its parent) with a TERM; Folio passes a TERM on to it.
    run --separate-stderr "$FOLIO" exec --secrets --restart gh -- sh -c '
        echo "$GH_USER|$GH_TOKEN" >> "$RUNS"
        [ "$(wc -l < "$RUNS")" -lt 3 ] && exit 0
        kill -TERM $PPID ; exec sleep 30'
    [ "$status" -eq 143 ]
    [ "$(cat "$RUNS")" = "$(printf 'shared-user|shared-token\n%.0s' 1 2 3)" ]
    [ "$(grep -c 'started sh (pid ' <<< "$stderr")" -eq 3 ]
    grep -q 'sh exited with status 0 after .s; again in 1s' <<< "$stderr"
    # The second quick run waits twice as long.
    grep -q 'sh exited with status 0 after .s; again in 2s' <<< "$stderr"
    grep -q 'sh exited with status 143; stopped' <<< "$stderr"
    # No value on the screen.
    [[ $stderr$output != *shared-token* ]] || false
}

@test "exec --restart-on-failure: runs again only after a failure; a 0 ends it, with 0" {
    run --separate-stderr "$FOLIO" exec --restart-on-failure gh -- sh -c '
        echo "$GH_USER" >> "$RUNS"
        [ "$(wc -l < "$RUNS")" -ge 3 ]'
    [ "$status" -eq 0 ]
    [ "$(wc -l < "$RUNS")" -eq 3 ]
    [ "$(grep -c 'sh exited with status 1 after' <<< "$stderr")" -eq 2 ]
    grep -q 'sh exited with status 0; done' <<< "$stderr"
}

@test "exec --restart-on-failure: a first run that ends with 0 is the only one" {
    run --separate-stderr "$FOLIO" exec --restart-on-failure gh -- sh -c 'echo run >> "$RUNS"'
    [ "$status" -eq 0 ]
    [ "$(wc -l < "$RUNS")" -eq 1 ]
}

@test "exec --restart-delay: the first wait" {
    run --separate-stderr "$FOLIO" exec --restart --restart-delay 2 gh -- sh -c '
        echo run >> "$RUNS"
        [ "$(wc -l < "$RUNS")" -lt 2 ] && exit 3
        kill -TERM $PPID ; exec sleep 30'
    [ "$status" -eq 143 ]
    grep -q 'sh exited with status 3 after .s; again in 2s' <<< "$stderr"
}

@test "exec --restart: the values are exported in the command, not in Folio" {
    [[ -r /proc/$$/environ ]] || skip "no /proc here"
    run --separate-stderr "$FOLIO" exec --secrets --restart gh -- sh -c '
        tr "\0" "\n" < /proc/$PPID/environ | grep -c "^GH_" >> "$RUNS"
        printf "%s\n" "${GH_TOKEN:+set}" >> "$RUNS"
        kill -TERM $PPID ; exec sleep 30'
    [ "$status" -eq 143 ]
    [ "$(cat "$RUNS")" = "$(printf '0\nset')" ]
}

@test "exec --restart: a TERM from outside, while the command runs, stops both" {
    "$FOLIO" exec --restart gh -- sh -c 'echo $$ > "$RUNS" ; exec sleep 30' \
        > "$SANDBOX/out" 2> "$SANDBOX/err" &
    FOLIO_PID=$!
    wait-for-file "$RUNS"
    child=$(cat "$RUNS")
    kill -TERM "$FOLIO_PID"
    status=0 ; wait "$FOLIO_PID" || status=$?
    FOLIO_PID=""
    [ "$status" -eq 143 ]
    run kill -0 "$child"
    [ "$status" -ne 0 ]
    grep -q 'sh exited with status 143; stopped' "$SANDBOX/err"
}

@test "exec --restart: a HUP while it waits to run again stops it" {
    "$FOLIO" exec --restart --restart-delay 30 gh -- sh -c 'echo run >> "$RUNS" ; exit 5' \
        > "$SANDBOX/out" 2> "$SANDBOX/err" &
    FOLIO_PID=$!
    wait-for-file "$RUNS"
    for (( i = 0; i < 50; i++ )); do grep -q 'again in 30s' "$SANDBOX/err" && break ; sleep 0.1 ; done
    kill -HUP "$FOLIO_PID"
    status=0 ; wait "$FOLIO_PID" || status=$?
    FOLIO_PID=""
    [ "$status" -eq 5 ]
    [ "$(wc -l < "$RUNS")" -eq 1 ]
    grep -q 'stopped' "$SANDBOX/err"
}

@test "exec --restart: a command that is not there stops it at once" {
    run -127 --separate-stderr "$FOLIO" exec --restart gh -- no-such-command-here
    [ "$status" -eq 127 ]
    [ "$(grep -c "there is no command 'no-such-command-here'" <<< "$stderr")" -eq 1 ]
    [[ $stderr != *'again in'* ]] || false
}

@test "exec --restart: -q leaves out the notes" {
    run --separate-stderr "$FOLIO" exec -q --restart-on-failure gh/user -- sh -c 'echo run >> "$RUNS"'
    [ "$status" -eq 0 ]
    [ -z "$stderr" ]
}

@test "exec --restart-delay: refused alone, and when not a whole number of seconds" {
    run --separate-stderr "$FOLIO" exec --restart-delay 3 gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"--restart-delay goes with --restart or --restart-on-failure"* ]] || false
    for bad in 0 -1 1.5 abc; do
        run --separate-stderr "$FOLIO" exec --restart --restart-delay "$bad" gh -- true
        [ "$status" -eq 1 ]
        [[ $stderr == *"--restart-delay is a whole number of seconds, 1 or more, not '$bad'"* ]] || false
    done
}

@test "shell --restart: refused" {
    run --separate-stderr "$FOLIO" shell --restart gh
    [ "$status" -eq 1 ]
    [[ $stderr == *"shell: --restart, --every, --cron and --restart-delay are for \`folio exec\`"* ]] || false
}

@test "exec --every: runs again the interval after each run ends, a failure too, no doubling" {
    run --separate-stderr "$FOLIO" exec --secrets --every 1 gh -- sh -c '
        echo "$GH_TOKEN" >> "$RUNS"
        [ "$(wc -l < "$RUNS")" -lt 3 ] && exit 2
        kill -TERM $PPID ; exec sleep 30'
    [ "$status" -eq 143 ]
    [ "$(cat "$RUNS")" = "$(printf 'shared-token\n%.0s' 1 2 3)" ]
    [ "$(grep -c 'sh exited with status 2 after .s; again in 1s' <<< "$stderr")" -eq 2 ]
    [[ $stderr != *'again in 2s'* ]] || false
}

@test "exec --every: a TERM while it waits stops it, with the last run's status" {
    "$FOLIO" exec --every 1h gh -- sh -c 'echo run >> "$RUNS"' > "$SANDBOX/out" 2> "$SANDBOX/err" &
    FOLIO_PID=$!
    for (( i = 0; i < 100; i++ )); do grep -q 'again in 3600s' "$SANDBOX/err" && break ; sleep 0.1 ; done
    kill -TERM "$FOLIO_PID"
    status=0 ; wait "$FOLIO_PID" || status=$?
    FOLIO_PID=""
    [ "$status" -eq 0 ]
    [ "$(wc -l < "$RUNS")" -eq 1 ]
    grep -q 'stopped' "$SANDBOX/err"
}

@test "exec --every: the interval in seconds, minutes, hours or days; anything else refused" {
    run interval-seconds-of 90 30s 5m 2h 1d
    [ "$output" = "90 30 300 7200 86400" ]
    for bad in 0 -5 1.5 10x 5mm m ''; do
        run --separate-stderr "$FOLIO" exec --every "$bad" gh -- true
        [ "$status" -eq 1 ]
        [[ $stderr == *"needs a value"* || $stderr == *"--every takes a number of seconds, or with s, m, h or d after it (90, 30m, 1h, 1d), not '$bad'"* ]] || false
    done
}

@test "exec --every: not with --restart, --restart-on-failure or --restart-delay" {
    run --separate-stderr "$FOLIO" exec --restart --every 5 gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"only one of --restart, --restart-on-failure, --every and --cron"* ]] || false
    run --separate-stderr "$FOLIO" exec --every 5 --restart-on-failure gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"only one of --restart, --restart-on-failure, --every and --cron"* ]] || false
    run --separate-stderr "$FOLIO" exec --every 5 --restart-delay 2 gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"--restart-delay goes with --restart or --restart-on-failure"* ]] || false
}

# interval-seconds-of <interval>...: Folio's interval-seconds of each, on one line.
interval-seconds-of() {
    local each out=()
    source "$FOLIO"
    for each in "$@"; do out+=("$(interval-seconds "$each")") ; done
    echo "${out[*]}"
}
