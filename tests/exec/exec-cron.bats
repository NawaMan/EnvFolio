#!/usr/bin/env bats

# folio exec --cron: the expression (parse-cron, cron-matches, straight from the script), and a
# live run through the real ./folio, against a throwaway GPG home and store.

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
    export RUNS="$SANDBOX/runs"
}

teardown() {
    gpgconf --kill all 2>/dev/null || true
    rm -rf "$SANDBOX"
}

make-store() {
    gpg --batch --passphrase '' --quick-generate-key "Test User <test@example.com>" default default never 2>>"$SANDBOX/gpg.err" || { echo "GPG-KEYGEN-FAILED:" >&2; cat "$SANDBOX/gpg.err" >&2; ls -la "$GNUPGHOME" >&2; false; }
    "$FOLIO" init --key test@example.com < /dev/null >/dev/null 2>&1
    "$FOLIO" insert text -t "shared-user" gh/user < /dev/null
    "$FOLIO" insert secret -m gh/token < <(printf 'shared-token\n') >/dev/null
}

# fields-of <expression>: the five value lists parse-cron gives, and the either-day rule, one line
# each; "refused" when it is not an expression.
fields-of() {
    source "$FOLIO"
    parse-cron "$1" || { echo refused ; return 0 ; }
    printf '%s\n' "$CRON_MINUTES" "$CRON_HOURS" "$CRON_DAYS" "$CRON_MONTHS" "$CRON_WEEKDAYS" "either=$CRON_EITHER_DAY"
}

# matches <expression> <minute> <hour> <day> <month> <weekday>: yes or no.
matches() {
    source "$FOLIO"
    parse-cron "$1" || { echo refused ; return 0 ; }
    if cron-matches "${@:2}"; then echo yes ; else echo no ; fi
}

@test "cron: numbers, ranges, steps, lists" {
    run fields-of '5,10-12 */6 1-31/10 */4 1-5'
    [ "${lines[0]}" = " 5 10 11 12 " ]
    [ "${lines[1]}" = " 0 6 12 18 " ]
    [ "${lines[2]}" = " 1 11 21 31 " ]
    [ "${lines[3]}" = " 1 5 9 " ]
    [ "${lines[4]}" = " 1 2 3 4 5 " ]
    [ "${lines[5]}" = "either=1" ]
}

@test "cron: a number with a step runs to the end; * is every value" {
    run fields-of '50/5 * * * *'
    [ "${lines[0]}" = " 50 55 " ]
    [ "$(wc -w <<< "${lines[1]}")" -eq 24 ]
    [ "$(wc -w <<< "${lines[2]}")" -eq 31 ]
    [ "${lines[5]}" = "either=0" ]
}

@test "cron: month and weekday names, any case; Sunday is 0 and 7" {
    run fields-of '0 0 * JAN,Mar-may sun,Fri'
    [ "${lines[3]}" = " 1 3 4 5 " ]
    [ "${lines[4]}" = " 0 5 " ]
    run fields-of '0 0 * * 7'
    [ "${lines[4]}" = " 7 0 " ]
    run fields-of '0 0 * * mon-7'
    [ "${lines[4]}" = " 1 2 3 4 5 6 7 0 " ]
    # sun is 0, so mon-sun is 1-0: refused, as cron does.
    run fields-of '0 0 * * mon-sun'
    [ "$output" = refused ]
}

@test "cron: @hourly, @daily, @midnight, @weekly, @monthly, @yearly, @annually" {
    run fields-of @hourly ;   [ "${lines[0]}" = " 0 " ] ; [ "$(wc -w <<< "${lines[1]}")" -eq 24 ]
    run fields-of @daily ;    [ "${lines[1]}" = " 0 " ] ; [ "$(wc -w <<< "${lines[2]}")" -eq 31 ]
    run fields-of @midnight ; [ "${lines[1]}" = " 0 " ]
    run fields-of @weekly ;   [ "${lines[4]}" = " 0 " ] ; [ "${lines[5]}" = "either=0" ]
    run fields-of @monthly ;  [ "${lines[2]}" = " 1 " ]
    run fields-of @yearly ;   [ "${lines[2]}" = " 1 " ] ; [ "${lines[3]}" = " 1 " ]
    run fields-of @annually ; [ "${lines[3]}" = " 1 " ]
}

@test "cron: what is not an expression is refused" {
    local bad
    for bad in '' '* * * *' '* * * * * *' '60 * * * *' '* 24 * * *' '* * 0 * *' '* * 32 * *' \
               '* * * 13 *' '* * * * 8' '*/0 * * * *' '5-1 * * * *' '1,,2 * * * *' 'a * * * *' \
               '* * * foo *' '@reboot' '@often' 'L * * * *' '* * 15W * *' '* * * * 1#2' \
               '1-* * * * *' '*/x * * * *' '-1 * * * *'; do
        run fields-of "$bad"
        [ "$output" = refused ] || { echo "not refused: '$bad'" ; false ; }
    done
}

@test "cron: matching a time" {
    [ "$(matches '*/15 9-17 * * mon-fri' 30 10 12 12 5)" = yes ]
    [ "$(matches '*/15 9-17 * * mon-fri' 31 10 12 12 5)" = no ]
    [ "$(matches '*/15 9-17 * * mon-fri' 30 18 12 12 5)" = no ]
    [ "$(matches '*/15 9-17 * * mon-fri' 30 10 13 12 6)" = no ]
    [ "$(matches '30 2 * * *' 30 2 1 1 0)" = yes ]
    [ "$(matches '0 0 * * 7' 0 0 13 12 0)" = yes ]
    [ "$(matches '0 0 1 jan *' 0 0 1 1 3)" = yes ]
    [ "$(matches '0 0 1 jan *' 0 0 1 2 3)" = no ]
}

@test "cron: day and weekday both given: either is enough; one a *: both must" {
    # 0 9 1 * mon: the 1st, and every Monday.
    [ "$(matches '0 9 1 * mon' 0 9 1 12 2)" = yes ]
    [ "$(matches '0 9 1 * mon' 0 9 7 12 1)" = yes ]
    [ "$(matches '0 9 1 * mon' 0 9 8 12 2)" = no ]
    # 0 9 * * mon: Mondays only; 0 9 1 * *: the 1st only; */2 starts with *, so it is AND too.
    [ "$(matches '0 9 * * mon' 0 9 8 12 2)" = no ]
    [ "$(matches '0 9 1 * *' 0 9 7 12 1)" = no ]
    [ "$(matches '0 9 */2 * mon' 0 9 3 12 2)" = no ]
    [ "$(matches '0 9 */2 * mon' 0 9 3 12 1)" = yes ]
}

@test "exec --cron: runs at the next minute, with the values, then waits for the one after" {
    make-store
    "$FOLIO" exec --secrets --cron '* * * * *' gh -- sh -c 'echo "$GH_USER|$GH_TOKEN" >> "$RUNS"' \
        > "$SANDBOX/out" 2> "$SANDBOX/err" &
    local folio_pid=$! i
    # At most a minute, and a little.
    for (( i = 0; i < 700; i++ )); do [[ -s $RUNS ]] && break ; sleep 0.1 ; done
    sleep 0.5
    kill -TERM "$folio_pid"
    local status=0 ; wait "$folio_pid" || status=$?
    cat "$SANDBOX/err"
    [ "$status" -eq 0 ]
    [ "$(cat "$RUNS")" = "shared-user|shared-token" ]
    grep -q "runs sh at the times '\* \* \* \* \*' says" "$SANDBOX/err"
    grep -q 'started sh (pid ' "$SANDBOX/err"
    grep -q 'sh exited with status 0 after .s$' "$SANDBOX/err"
    grep -q 'stopped' "$SANDBOX/err"
}

@test "exec --cron: refused before anything is read; not with --every" {
    make-store
    run --separate-stderr "$FOLIO" exec --cron '61 * * * *' gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"--cron takes a cron expression — five fields, minute hour day month weekday ('*/15 9-17 * * mon-fri'), or @hourly, @daily, @weekly, @monthly or @yearly — not '61 * * * *'"* ]] || false
    run --separate-stderr "$FOLIO" exec --cron @daily --every 5 gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"only one of --restart, --restart-on-failure, --every and --cron"* ]] || false
    run --separate-stderr "$FOLIO" exec --cron=@daily --restart-delay 5 gh -- true
    [ "$status" -eq 1 ]
    [[ $stderr == *"--restart-delay goes with --restart or --restart-on-failure"* ]] || false
}
