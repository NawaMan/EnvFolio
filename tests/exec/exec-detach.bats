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

@test "exec --detach: a log that is a symbolic link is refused, before anything is read" {
    : > "$SANDBOX/elsewhere"
    ln -s "$SANDBOX/elsewhere" "$LOG"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"exec: the log $LOG is a symbolic link; name the file itself."* ]] || false
    # Dangling, too: Folio would make the file it leads to.
    rm "$LOG" "$SANDBOX/elsewhere"
    ln -s "$SANDBOX/elsewhere" "$LOG"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"is a symbolic link"* ]] || false
    [ ! -e "$SANDBOX/elsewhere" ]
}

@test "exec --detach: a log others can read or write is refused, with how to make it private" {
    : > "$LOG"
    chmod 644 "$LOG"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"exec: other users can read or write the log $LOG. To make it private:"*"chmod 600 $LOG"* ]] || false
    chmod 620 "$LOG"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" gh -- true
    [ "$status" -eq 1 ]
    # A private one that is there is taken, and added to.
    chmod 600 "$LOG"
    echo "before" > "$LOG"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$PID_FILE" \
        gh -- sh -c 'echo run >> "$RUNS" ; exec sleep 60' 3>&-
    [ "$status" -eq 0 ]
    wait-until lines-in "$RUNS" 1
    [ "$(head -n 1 "$LOG")" = before ]
}

@test "exec --detach: a log that is not a file is refused" {
    mkdir "$LOG"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" gh -- true
    [ "$status" -eq 1 ]
}

@test "exec --detach: a pid file that is a symbolic link is refused, and what it leads to is left alone" {
    echo "keep" > "$SANDBOX/elsewhere"
    ln -s "$SANDBOX/elsewhere" "$PID_FILE"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$PID_FILE" gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"exec: the pid file $PID_FILE is a symbolic link; name the file itself."* ]] || false
    [ "$(cat "$SANDBOX/elsewhere")" = keep ]
    PID_FILE=""
}

@test "check-run-file: a log or a pid file that is someone else's is refused" {
    : > "$LOG" ; chmod 600 "$LOG"
    : > "$PID_FILE"
    run bash -c 'source "$1"; is-own-file() { return 1; }; check-run-file exec log "$2"' \
        _ "$FOLIO" "$LOG"
    [ "$status" -eq 1 ]
    [[ $output == *"exec: the log $LOG is not yours, so it is not used."* ]] || false
    run bash -c 'source "$1"; is-own-file() { return 1; }; check-run-file exec pid "$2"' \
        _ "$FOLIO" "$PID_FILE"
    [ "$status" -eq 1 ]
    [[ $output == *"exec: the pid file $PID_FILE is not yours, so it is not used."* ]] || false
    # Yours: taken.
    run bash -c 'source "$1"; check-run-file exec log "$2" && check-run-file exec pid "$3"' \
        _ "$FOLIO" "$LOG" "$PID_FILE"
    [ "$status" -eq 0 ]
    PID_FILE=""
}

@test "exec --detach: Folio keeps no core dump; the command gets the limit Folio was started with" {
    [[ -r /proc/self/limits ]] || skip "no /proc/<pid>/limits here"
    hard=$(ulimit -H -c)
    [[ $hard != 0 ]] || skip "core dumps are off here (hard limit 0)"
    run --separate-stderr bash -c 'ulimit -S -c "$1" ; shift ; exec "$@"' _ "$hard" \
        "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$PID_FILE" \
        gh -- sh -c 'ulimit -c >> "$RUNS" ; exec sleep 60' 3>&-
    [ "$status" -eq 0 ]
    wait-until lines-in "$RUNS" 1
    [ "$(cat "$RUNS")" = "$hard" ]
    pid=$(cat "$PID_FILE")
    grep -E '^Max core file size +0 ' "/proc/$pid/limits"
}

# A first start held at its passphrase step, until $SANDBOX/go is there: its store passphrase
# comes on fd 4, from a process that waits for that file. Its pid in FIRST.
start-held() {
    "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$PID_FILE" --store-passphrase-fd 4 \
        gh -- sh -c 'echo run >> "$RUNS" ; exec sleep 60' 3>&- \
        4< <(exec 3>&- ; while [ -d "$SANDBOX" ] && [ ! -e "$SANDBOX/go" ]; do sleep 0.1; done
             printf 'any\n') >/dev/null 2>&1 &
    FIRST=$!
}
holds() { [[ -s $PID_FILE && $(cat "$PID_FILE") == "$1" ]] ; }

@test "exec --detach: a second start is refused while the first is still at its passphrase step" {
    start-held
    # The first has the pid file before it reads anything.
    wait-until holds "$FIRST"
    run --separate-stderr "$FOLIO" exec --restart --detach --log "$LOG" --pid-file "$PID_FILE" \
        gh -- sh -c 'echo second >> "$RUNS"' 3>&-
    [ "$status" -eq 1 ]
    [[ $stderr == *"$PID_FILE says pid $FIRST, which still runs"* ]] || false
    # The first goes on, and the background Folio takes the file over.
    touch "$SANDBOX/go"
    wait-until lines-in "$RUNS" 1
    [ "$(cat "$RUNS")" = run ]
    wait-until gone "$FIRST"
    [[ -s $PID_FILE && $(cat "$PID_FILE") != "$FIRST" ]] || false
    kill -0 "$(cat "$PID_FILE")"
}

@test "exec --detach: a start stopped at its passphrase step leaves no pid file" {
    start-held
    wait-until holds "$FIRST"
    kill -TERM "$FIRST"
    wait-until gone "$FIRST"
    touch "$SANDBOX/go"
    [ ! -e "$PID_FILE" ]
    [ ! -e "$RUNS" ]
}

@test "claim-pid-file: one claim of two; a pid file whose Folio ended is taken over" {
    run bash -c 'source "$1"; claim-pid-file exec "$2" && cat "$2"' _ "$FOLIO" "$PID_FILE"
    [ "$status" -eq 0 ]
    # That Folio has ended: its pid file was released on exit.
    [ ! -e "$PID_FILE" ]
    echo 999999 > "$PID_FILE"
    run bash -c 'source "$1"; claim-pid-file exec "$2"; [ "$(cat "$2")" = "$$" ] && echo claimed; trap - EXIT' \
        _ "$FOLIO" "$PID_FILE"
    [ "$output" = claimed ]
    # Held by a pid that runs: refused, and left as it is.
    echo "$$" > "$PID_FILE"
    run bash -c 'source "$1"; claim-pid-file exec "$2"' _ "$FOLIO" "$PID_FILE"
    [ "$status" -eq 1 ]
    [ "$(cat "$PID_FILE")" = "$$" ]
    PID_FILE=""
}
