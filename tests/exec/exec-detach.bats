#!/usr/bin/env bats

# folio exec --detach --log <file> [--pid-file <file>], through the real ./folio, against a
# throwaway GPG home and store. The end of a terminal is a tmux pane, on a socket of its own in the
# sandbox (never the user's tmux).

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
    [[ $FOLIO_STORE_DIR == "$SANDBOX"/* && $GNUPGHOME == "$SANDBOX"/* ]] || false
    FOLIO="$BATS_TEST_DIRNAME/../../folio"
    # What each run of the command writes, one line a run; Folio's log; its pid file.
    export RUNS="$SANDBOX/runs"
    LOG="$SANDBOX/folio.log"
    PID_FILE="$SANDBOX/folio.pid"
    TMUX_SOCKET="$SANDBOX/tmux.sock"
    unset TMUX
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
    "$FOLIO" insert text -t "shared-user" gh/user < /dev/null
    "$FOLIO" insert secret -m gh/token < <(printf 'shared-token\n') >/dev/null
}

teardown() {
    # A background Folio still running: stop it.
    if [[ -s ${PID_FILE:-} ]]; then kill -TERM "$(cat "$PID_FILE")" 2>/dev/null || true ; fi
    command -v tmux >/dev/null && tmux -S "$TMUX_SOCKET" kill-server 2>/dev/null || true
    gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

# Each Folio that goes on in the background is started with 3>&-: bats waits for whatever still
# holds its fd 3.

# wait-until <command>...: until <command> succeeds, for up to 10 seconds.
wait-until() {
    local i
    for (( i = 0; i < 100; i++ )); do "$@" && return 0 ; sleep 0.1 ; done
    return 1
}
lines-in() { [[ -f $1 ]] && (( $(wc -l < "$1") >= $2 )) ; }
gone()     { ! kill -0 "$1" 2>/dev/null ; }

@test "exec --detach: gives the prompt back, runs in the background with the values; TERM stops it" {
    run --separate-stderr "$FOLIO" exec --secrets --restart --detach --log "$LOG" --pid-file "$PID_FILE" \
        gh -- sh -c 'echo "$GH_USER|$GH_TOKEN" >> "$RUNS" ; exec sleep 60' 3>&-
    [ "$status" -eq 0 ]
    [ -z "$output" ]
    pid=$(cat "$PID_FILE")
    [[ $stderr == "folio exec: runs in the background as pid $pid; its output and notes go to $LOG. To stop it: kill $pid" ]] || false
    wait-until lines-in "$RUNS" 1
    [ "$(cat "$RUNS")" = "shared-user|shared-token" ]
    grep -q 'started sh (pid ' "$LOG"
    # The log is private.
    [ "$(ls -l "$LOG" | cut -c1-10)" = "-rw-------" ]
    kill -TERM "$pid"
    wait-until gone "$pid"
    wait-until grep -q 'sh exited with status 143; stopped' "$LOG"
    # The pid file goes with it.
    [ ! -e "$PID_FILE" ]
    # No value in the log.
    run grep -c 'shared-token' "$LOG"
    [ "$output" = 0 ]
}

@test "exec --detach: a HUP ends the run going on and runs it again at once" {
    "$FOLIO" exec --restart --restart-delay 30 --detach --log "$LOG" --pid-file "$PID_FILE" \
        gh -- sh -c 'echo $$ >> "$RUNS" ; exec sleep 60' 2>/dev/null 3>&-
    pid=$(cat "$PID_FILE")
    wait-until lines-in "$RUNS" 1
    kill -HUP "$pid"
    wait-until lines-in "$RUNS" 2
    grep -q 'sh exited with status 143, on a HUP; running it again now' "$LOG"
    # Not the 30 seconds' wait: at once. Two runs, two processes; Folio still runs.
    [ "$(sort -u "$RUNS" | wc -l)" -eq 2 ]
    kill -0 "$pid"
    kill -TERM "$pid"
    wait-until gone "$pid"
}

@test "exec --detach --every: a HUP while it waits runs it now" {
    "$FOLIO" exec --every 1h --detach --log "$LOG" --pid-file "$PID_FILE" \
        gh -- sh -c 'echo run >> "$RUNS"' 2>/dev/null 3>&-
    pid=$(cat "$PID_FILE")
    wait-until grep -q 'again in 3600s' "$LOG"
    kill -HUP "$pid"
    wait-until lines-in "$RUNS" 2
    grep -q 'HUP: running sh again now' "$LOG"
    # A TERM right after the run, as Folio starts its sleep, still stops it (bash 3.2 lost it once).
    kill -TERM "$pid"
    wait-until gone "$pid"
    # Folio's own sleep, stopped with a KILL, leaves no "Killed" in the log.
    [[ $(cat "$LOG") != *Killed* ]] || false
}

@test "exec --detach: lives on when the terminal it was started in ends" {
    command -v tmux >/dev/null || skip "no tmux here"
    # Folio is the pane's only process — the terminal's session leader — and the pane ends with it,
    # so the end of the terminal comes at once.
    tmux -S "$TMUX_SOCKET" new-session -d -s tty -x 100 -y 30 \
        "'$FOLIO' exec --restart --detach --log '$LOG' --pid-file '$PID_FILE' gh -- sh -c 'echo \$\$ >> \"\$RUNS\" ; exec sleep 60'"
    wait-until lines-in "$RUNS" 1
    pid=$(cat "$PID_FILE")
    tmux -S "$TMUX_SOCKET" kill-server 2>/dev/null || true
    sleep 2
    # Still running, the same run: no HUP reached it.
    kill -0 "$pid"
    [ "$(wc -l < "$RUNS")" -eq 1 ]
    kill -0 "$(cat "$RUNS")"
    [[ $(cat "$LOG") != *HUP* ]] || false
    kill -TERM "$pid"
    wait-until gone "$pid"
}

@test "exec --detach: a pid file whose pid still runs is refused, before anything is read" {
    echo "$$" > "$PID_FILE"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$PID_FILE" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"$PID_FILE says pid $$, which still runs. Stop it (kill $$), or name another --pid-file."* ]] || false
    [ "$(cat "$PID_FILE")" = "$$" ]
    PID_FILE=""
}

@test "exec --detach: a pid file left by a Folio that ended is taken over" {
    echo 999999 > "$PID_FILE"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$PID_FILE" \
        gh -- sh -c 'echo run >> "$RUNS" ; exec sleep 60' 3>&-
    [ "$status" -eq 0 ]
    [ "$(cat "$PID_FILE")" != 999999 ]
    wait-until lines-in "$RUNS" 1
}

@test "exec --detach: a command that is not there is said here, and nothing goes on in the background" {
    run -127 --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$PID_FILE" \
        gh -- no-such-command-here
    [[ $stderr == *"there is no command 'no-such-command-here'"* ]] || false
    [ ! -e "$PID_FILE" ]
    [[ $stderr != *"runs in the background"* ]] || false
}

@test "exec --detach: refused without a run again, without --log, or with a log it cannot write" {
    run --separate-stderr "$FOLIO" exec --detach --log "$LOG" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"--detach goes with --restart, --restart-on-failure, --every or --cron"* ]] || false
    run --separate-stderr "$FOLIO" exec --restart --detach gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"--detach needs --log <file>, for the command's output and Folio's notes"* ]] || false
    run --separate-stderr "$FOLIO" exec --restart --log "$LOG" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"--log and --pid-file go with --detach"* ]] || false
    run --separate-stderr "$FOLIO" exec --restart --pid-file "$PID_FILE" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"--log and --pid-file go with --detach"* ]] || false
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$SANDBOX/no/such/folder/log" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"cannot write to the log $SANDBOX/no/such/folder/log"* ]] || false
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$SANDBOX/no/such/pid" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"cannot write the pid file $SANDBOX/no/such/pid"* ]] || false
    run --separate-stderr "$FOLIO" shell --detach --log "$LOG" gh
    [ "$status" -eq 1 ]
    [[ $stderr == *"shell: --detach, --log and --pid-file are for \`folio exec\`"* ]] || false
}

@test "exec --detach --names: shows the names, starts nothing, makes no log" {
    run --separate-stderr "$FOLIO" exec --names --restart --detach --log "$LOG" --pid-file "$PID_FILE" gh -- true
    [ "$status" -eq 0 ]
    [[ $output == *GH_USER* ]] || false
    [ ! -e "$LOG" ]
    [ ! -e "$PID_FILE" ]
}
