# EnvFolio Manual

One section per command, one subsection per example. Every example that can run without a
keyboard has a matching test in `tests/` named `MANUAL: <command> — <example>`.

## Contents

- **Start:** [Names](#names) · [`help`](#folio-help) · [`init`](#folio-init) ·
  [`path`](#folio-path) · [`ls`](#folio-ls) · [`info`](#folio-info)
- **Tags:** [`tag add`](#folio-tag-add) · [`tag rm`](#folio-tag-rm) · [`tag ls`](#folio-tag-ls)
- **Notes:** [`note set`](#folio-note-set) · [`note edit`](#folio-note-edit) ·
  [`note show`](#folio-note-show) · [`note rm`](#folio-note-rm) · [`note ls`](#folio-note-ls)
- **Texts:** [`ls text`](#folio-ls-text) · [`find text`](#folio-find-text) ·
  [`grep text`](#folio-grep-text) · [`show text`](#folio-show-text) ·
  [`insert text`](#folio-insert-text) · [`edit text`](#folio-edit-text) ·
  [`generate text`](#folio-generate-text) · [`rm text`](#folio-rm-text) ·
  [`mv text`](#folio-mv-text) · [`cp text`](#folio-cp-text)
- **Secrets:** [`ls secret`](#folio-ls-secret) · [`find secret`](#folio-find-secret) ·
  [`grep secret`](#folio-grep-secret) · [`show secret`](#folio-show-secret) ·
  [`insert secret`](#folio-insert-secret) · [`edit secret`](#folio-edit-secret) ·
  [`generate secret`](#folio-generate-secret) · [`rm secret`](#folio-rm-secret) ·
  [`mv secret`](#folio-mv-secret) · [`cp secret`](#folio-cp-secret)
- **Generated values:** [`generate … --as`](#generate-a-uuid-hex-or-a-number) ·
  [`rotate`](#folio-rotate)
- **Running commands:** [Feeding a command](#feeding-a-command-contract-store-and-namespaces) ·
  [`exec`](#folio-exec) · [`shell`](#folio-shell) · [`check vars`](#folio-check-vars) ·
  [`vars ls`](#folio-vars-ls) · [`vars populate`](#folio-vars-populate)
- **Tab completion:** [`completion`](#folio-completion)
- **Moving the store:** [`backup`](#folio-backup) · [`restore`](#folio-restore) ·
  [`export`](#folio-export) · [`import`](#folio-import)
- **Passphrases:** [Prompts in a window (GUI)](#passphrase-prompts-in-a-window-gui) ·
  [Without a prompt](#passphrases-without-a-prompt) ·
  [Never asked, on a machine you trust](#never-asked-on-a-machine-you-trust) ·
  [Leave no passphrase behind](#leave-no-passphrase-behind)
- **Unattended:** [Running unattended](#running-unattended) — a server kept running, a job every
  hour or at set times, health checks, starting at boot
- **Scripts:** [Just the output](#just-the-output) (`-q`, `--quiet`)

---

## Names

An item's name is a path: folders split by `/`, then the item. Each part is made of

| | |
| --- | --- |
| letters and digits | `a`–`z`, `A`–`Z`, `0`–`9` (no other letters, such as `é`) |
| `_`, `-` and `.` | `api-key`, `host.name`, `user_name`; not a whole part of `.` or `..` |
| `@`, at the start of a folder at the front | a *namespace*: `@nawa/gh/token`, `@app2/@prod/server/user` |

Nothing else: no blank, no `=` (which `folio exec VAR=<name>` reads), no `$`, `{`, `}` or `*` (which a
vars file reads), no `+`, `:`, `#`, quotes and the rest. So every name gives a variable name by the
plain rule (see [Variable names](#folio-exec)), and none is mistaken for something else on a
command line or in a vars file.

`insert`, `edit` (of a new item), `generate` and the new name of `mv` and `cp` — texts and
secrets — keep to it. A name already in the store is taken as it is, whatever it holds: one made
with plain `pass`, or before Folio had this rule, can still be shown, edited, used, moved to a new
name and removed, and `import` and `restore` bring such names in as they are.

### A name that is refused

```bash
folio insert text db=prod --text deploy
```

```
folio: insert text: 'db=prod' is not a valid name: '=' is not allowed. A name is letters, digits, _ . - and /; @ starts a namespace folder, as in @app2/@prod/db/pass.
```

Nothing is written. The same for a blank, a `+`, or an `@` anywhere but at the start of a folder at
the front (`gh/@work/token`).

### A namespace

```bash
folio insert text @app2/@prod/server/user --text deploy
```

Each folder at the front may start with `@`. The item itself, the last part, does not.

### A name from before

```bash
pass insert gh/api+key        # made with plain pass
folio mv secret gh/api+key gh/api-key
```

The old name is moved to one that keeps to the rule; moving it to another name with a `+` would be
refused.

---

## `folio help`

```
folio help [command]
```

### List the commands

```bash
folio help
```

Lists every command, one line each.

### Help for one command

```bash
folio help init
```

The usage and options of `folio init` — the same as `folio init --help`.

### The action first, then the kind

A command on items names the action, then the kind: `folio show text web/user`,
`folio insert secret web/github`, `folio check vars prod.vars`. Typed the other way round
(`folio text show web/user`), it works the same.

---

## `folio init`

Creates the Folio store (`$FOLIO_STORE_DIR`, default `~/.folio`): picks or creates the GPG key that
encrypts it, runs `pass init`, and starts the store's git history.

```
folio init [--key <id>] [--allow-unsafe-folder]
folio init [--new-key] [--name <name>] [--email <email>] [--key-type <pqc|classical>] [--store-passphrase-stdin|--store-passphrase-fd <n>] [--allow-unsafe-folder]
```

| Option | Meaning |
| --- | --- |
| `--key <id>` | Use an existing secret key — fingerprint, key id or email; must match exactly one key. No passphrase is needed: the store only encrypts to the key. |
| `--new-key` | Create a new key. Implied by any of the options below. See *Post-quantum keys*. |
| `--name <name>` | The new key's name. |
| `--email <email>` | The new key's email. |
| `--key-type <pqc\|classical>` | The new key's kind, without asking: `pqc` (post-quantum; needs gpg 2.5.21 or later, refused on an older one) or `classical` (gpg's default key). See *Post-quantum keys*. |
| `--store-passphrase-stdin` | Read the new key's passphrase from the first line of stdin instead of gpg's prompt. Needs `--name` and `--email`. An empty passphrase is refused. |
| `--store-passphrase-fd <n>` | Read the new key's passphrase from the first line of file descriptor `<n>` (e.g. `--store-passphrase-fd 3 3< pass.txt`). stdin stays free, so anything not given is still asked for. An empty passphrase is refused. |
| `--allow-unsafe-folder` | Use an existing empty folder that is someone else's or open to other users without asking. The warning still shows. See *The store folder is private*. |
| `-h`, `--help` | Show the options and stop. Nothing is created. |

`--opt=value` works as well as `--opt value`. Folio first says what it needs, then confirms each
input given and asks for the ones that are not; only then is anything made. Before gpg asks you to
choose a new key's passphrase, Folio says so and waits for Enter. `--key` cannot be combined
with the new-key options. It fails if `$FOLIO_STORE_DIR` is a folder with anything in it;
an empty folder is fine.

### Post-quantum keys

With gpg 2.5.21 or later, a new key can be post-quantum (gpg's `pqc`: ML-KEM together with an
elliptic curve), which also protects the secrets from a future quantum computer. When anything
for the new key is asked, its kind is asked too:

```
1) Post-quantum (recommended) — ML-KEM-768 + Brainpool P-256, Brainpool P-384
2) Classical — X25519, Ed25519
```

With every input given as an option, it is post-quantum without asking. `--key-type pqc` or
`--key-type classical` picks it without asking — e.g. a scripted init for a store that machines
with gpg 2.4 must open:

```bash
folio init --name "Jane Doe" --email jane@example.com --key-type classical --store-passphrase-fd 3 3< pass.txt
```

With an older gpg, nothing changes: the key is gpg's default, and `--key-type pqc` is refused. A store with a post-quantum key needs gpg 2.5.21 or
later on every machine that opens it. Texts are still signed classically: gpg has no post-quantum
signatures yet.

So do the files made from it: `folio backup` says so when the store's key is post-quantum, and
`folio export --to` when the key it locks to is. On an older gpg, `restore`, `import` and
`exec`/`shell --from` refuse such a file before changing anything — an older gpg would take the
key without a word, then fail to decrypt with it. The refusal says why, and links to
[Updating gpg for post-quantum keys](README.md#updating-gpg-for-post-quantum-keys).

For a key with special needs — another algorithm, a smart card, another expiry — make it with
gpg first, then pick it, or pass it with `--key`.

### Ask for everything

```bash
folio init
```

Shows a menu of your secret keys plus *Create a new key* (straight to creating one if you have
none). A new key asks for your name and email — pre-filled from git — then gpg asks for the
passphrase.

*Interactive — checked by hand, no automated test.*

### Use an existing key, no prompts

```bash
folio init --key jane@example.com < /dev/null
```

Uses the one secret key matching `jane@example.com`. Nothing is asked, so this works in a script.

### Create a new key, no prompts

```bash
folio init --name "Jane Doe" --email jane@example.com --store-passphrase-stdin < passphrase-file
```

Creates a key for `Jane Doe <jane@example.com>` protected by the first line of `passphrase-file`.
Feed the passphrase from a file (made under `umask 077`) or another secret tool — not with
`echo`, which leaves it in your shell history.

### Use another store folder

```bash
FOLIO_STORE_DIR=~/work-folio folio init --key jane@example.com
```

Creates the store in `~/work-folio` instead of `~/.folio`. Every later `folio` command needs the
same `FOLIO_STORE_DIR` to use it.

### When the store folder already exists

An **empty** folder is fine: the store is made inside it (it may be a mount point, such as an
encrypted volume or a bind mount). Its mode and owner are left as they are — see *The store folder
is private*.

Otherwise `folio init` refuses to run, and changes nothing:

- **A ready Folio store** (it has `.gpg-id` and a git history) — says the store already exists.
- **Anything else** in the folder, even only hidden files — says it is not a ready Folio store.
  This is what an earlier `folio init` leaves if it stopped partway (an error, Ctrl-C, a
  closed terminal): remove the folder and run `folio init` again. A key created by the
  earlier run is kept, and shows up in the key menu.

### The store folder is private

When `folio init` or `folio restore` creates the store folder, only you can get
into it (`700`): even encrypted, the names of your entries and the plain texts would show to other
users. An existing empty folder you point them at (a bind mount, say) is used as it is — that is
your call.

Like gpg for its home folder, Folio checks whether the store's folder belongs to someone else,
or other users can get into it (as they can into a store made by Folio 0.1.0):

```
folio: warning: /home/you/.folio belongs to root, not to you: they can read and change your store.
folio: warning: other users can get into /home/you/.folio. To make it private:
    chmod 700 /home/you/.folio
```

- **`folio init`, `folio restore`, `folio import`** — the commands that put your items there —
  warn, then ask `Use /home/you/.folio anyway? [y/N]`. Anything but yes stops them, and nothing
  changes; so does nothing to answer with (stdin at its end, or carrying a passphrase).
  `--allow-unsafe-folder` answers yes for them, in a script say; the warning still shows.
- **Every other command** that uses the store warns, and carries on.

There is no setting to hide the warning: whose folder holds your texts and secrets is worth seeing
every time. Fix the folder instead, or keep the store somewhere else.

---

## `folio path`

Prints the Folio store's folder: `$FOLIO_STORE_DIR`, default `~/.folio`, as an absolute path. It
works whether or not the store exists yet.

```
folio path
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. |

### Print the store's folder

```bash
folio path
```

```
/home/jane/.folio
```

---

## `folio ls`

Lists the texts and secrets in the Folio store together as one tree: names only, never values.
Each name is marked **(S)** for a secret or **(T)** for a text. A name that is both shows twice.
On a screen, secrets are yellow and texts green — the colours in `ls text`, `ls secret` and `find`
too — and, when the terminal draws emoji, marked 🔑 and 📄 instead: `🔑github`. folio asks the
terminal (it writes 🔑, asks where the cursor went, and wipes the line), so a terminal that cannot
draw them keeps (S)/(T), as does `TERM=linux` or a locale that is not UTF-8. Sent to a pipe or a
file, with `TERM=dumb`, or with `--plain`, there are neither colours nor emoji (`NO_COLOR` takes
only the colours away) — what scripts and the examples below see.
Signatures (`.txt.sig`), tags (`.tags`) and notes (`.note`) are left out.

```
folio ls [--flat] [--plain] [--tag <tag>]... [--use <@namespace>] [--from <export> [--file-passphrase-fd <n>] [--key-passphrase-fd <n>]] [<subfolder>]
```

| Option | Meaning |
| --- | --- |
| `--flat` | Full names, one per line, sorted, instead of a tree: `(S)web/github`. |
| `--tag <tag>` | Only the items that carry the tag ([`folio tag add`](#folio-tag-add)); a `#` in front is dropped. Given more than once: those that carry every one. A folder with none is left out. |
| `--use <@namespace>` | Only what is under the namespace (`@app2`, or `@app2/@prod`), named without it, as [`exec --use`](#peel-a-namespace-with---use) names it. A `<subfolder>` is then one under it. |
| `--plain` | Mark secrets (S) and texts (T), with no colour, even on a screen. |
| `--from <export>` | List what is in a file made by `folio export`, not in the store: its path, ending in `.folio`, or its name in `FOLIO_FILE_DIR` (see [An export's path, or its name](#an-exports-path-or-its-name)). gpg asks for the file's passphrase, or uses your key the file is locked to. No store is needed, and none is made or touched; the file is opened in a private temporary folder, removed when `folio` is done. |
| `--file-passphrase-fd <n>` | With `--from`: the file's passphrase, from the first line of file descriptor `<n>`, instead of gpg's prompt. |
| `--key-passphrase-fd <n>` | With `--from`: the passphrase of the export's own key, if one was set on it when it was exported, from the first line of file descriptor `<n>`. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

Only a folder can be listed. It needs a ready store (`folio init`), unless it lists an export. `folio ls text` and
`folio ls secret` list one kind (below); a folder named `text` or `secret` at the top is listed
with its `/`: `folio ls text/`.

### List everything

```bash
folio ls
```

```
EnvFolio Store
├── (T)note
└── web
    ├── (S)github
    ├── (T)github
    └── (T)home
```

### List one folder

```bash
folio ls web
```

Lists only what is under `web`.

### List flat

```bash
folio ls --flat
```

```
(T)note
(S)web/github
(T)web/github
(T)web/home
```

One full name per line, ready for `grep` or a script.

### List the items with a tag

```bash
folio ls --tag work
folio ls --tag work gh           # only those under gh/
folio ls --flat --tag work
```

```
EnvFolio Store (tag: work)
├── gh
│   ├── (S)token
│   └── (T)user
└── web
    └── (T)home
```

`ls text --tag` and `ls secret --tag` list one kind. Only the `.tags` files are read.

### List a namespace, named without it

```bash
folio ls --flat --use @local
```

```
(T)db/host
(S)gh/token
(T)gh/user
```

`folio ls @local` lists the same items under their full names (`@local/gh/token`).

### A tag and a namespace together

```bash
folio ls --tag work --use @local
```

```
EnvFolio Store (@local; tag: work)
└── gh
    └── (S)token
```

### List what is in an export file

```bash
folio ls --from app2-prod
```

```
EnvFolio Export: ~/.local/folio/app2-prod.folio
└── gh
    ├── (S)token
    └── (T)user
```

Lists what `folio export` put in the file, without importing it: `--from` takes the file's path or
its name in `FOLIO_FILE_DIR`, as `folio exec --from` does. `ls text --from` and `ls secret --from`
list one kind.

---

## `folio info`

Shows what is known about one text or secret — never its value, a text's contents or a key, and
nothing is decrypted or asked: no passphrase is needed.

```
folio info <name>
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. Works without a store. |

For either kind: the file and its size, the variable `exec` and `shell` give it, when it was
created and last modified, how many commits changed it and the names it had before an `mv`, and
whether it has changes not yet committed, its tags ([`folio tag add`](#folio-tag-add)) or
`none`, and the first line of its note ([`folio note set`](#folio-note-set)) — with how many
lines follow it — or `none`. The times come from the store's git history (every
change is a commit), in local time, not from the file: `restore` and `import` make files anew.
A text also shows who signed it and when, and whether the signature verifies with the store's key
— a text changed outside Folio is reported, not refused as `show text` does. A secret shows the
keys it is encrypted to, each the store's key or **STALE** (not in the `.gpg-id` that covers it,
e.g. after the store's key was changed by hand), and when each expires — or that it has expired,
or was revoked. A key not in your keyring is shown by its id, without being called STALE: whether
it is the store's key can then only be told when `.gpg-id` names that id.
A name that is both a text and a secret shows both, the text first. It needs a ready store
(`folio init`).

### Show a secret's metadata

```bash
folio info gh/token
```

```
gh/token  (secret)
  File:         ~/.folio/gh/token.gpg   (412 bytes, encrypted)
  Variable:     GH_TOKEN
  Created:      2026-09-02 14:11  (a1b2c3d  Add given password for github/token to store.)
  Modified:     2026-11-01 09:30  (d4e5f6a  Rename github/token to gh/token.)
  Changes:      2 commits;  was named: github/token
  Uncommitted:  no
  Tags:         rotate-2027, work
  Note:         Renew before March 2027  (+4 lines: folio note show gh/token)
  Generated:    no (not made by folio generate)
  Encrypted to: 3965E1B66F05078C Jane Doe <jane@example.com>   (the store's key; never expires)
```

### Show a text's metadata

```bash
folio info gh/user
```

```
gh/user  (text)
  File:         ~/.folio/gh/user.txt
  Size:         5 bytes, 1 line
  Variable:     GH_USER
  Created:      2026-09-02 14:10  (b2c3d4e  Add given text for gh/user to store.)
  Modified:     2026-09-02 14:10  (b2c3d4e  Add given text for gh/user to store.)
  Changes:      1 commit
  Uncommitted:  no
  Tags:         none
  Note:         none
  Generated:    no (not made by folio generate)
  Signed by:    Jane Doe <jane@example.com>, 2026-09-02 14:10 — valid
```

---

## `folio tag add`

Puts tags on a text or a secret: your own labels, like hashtags, to mark the items of a project,
the ones to rotate next year, the ones a colleague gave you. A tag is letters, digits, `_`, `-`
and `.`, not starting with `-` or `.`; a `#` in front is dropped (quote it, or the shell takes it
for a comment: `'#work'`).

```
folio tag add <name> <tag>...
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. Works without a store. |

`<name>` can be a folder: every text and secret under it gets the tags (the folder itself has
none, so an item added to it later is not tagged).

The tags are kept in `<name>.tags` next to the item, one per line, sorted, and committed to the
store's git history. They are **plain and not signed**, as the names are: never put a secret in
one. No passphrase is needed. A text and a secret of the same name share their tags.
[`folio info`](#folio-info) shows them.

The tags go with the item: `mv` and `cp` (of a text or a secret) carry them to the new name, added
to those it has; `rm` removes them once no item of that name is left. `folio backup` holds them,
and `folio export` puts them in the file, plain, for `folio import` to add to those the item has
in the store. Tags do not pick what `exec` and `shell` load.

### Tag an item

```bash
folio tag add gh/token work rotate-2027
folio info gh/token
```

```
gh/token  (secret)
  ...
  Tags:         rotate-2027, work
  ...
```

### Tag every item in a folder

```bash
folio tag add gh public
folio tag ls
```

```
public (3)
```

### The tags go into an export, and come back with import

```bash
folio export --secrets -o items.folio gh     # here
folio import --all items.folio               # there
folio ls --flat --tag work
```

```
(S)gh/token
(T)gh/user
```

### The tags are in a backup, and come back with restore

```bash
folio backup /media/usb
# ... on the new machine:
folio restore /media/usb/backup-…--folio.tar.gz
folio info gh/token                          # its Tags: line is as it was
```

---

## `folio tag rm`

Takes tags off a text or a secret. When one of them is not on it, nothing is changed. `<name>` can
be a folder: the tags are taken off every text and secret under it that has them.

```
folio tag rm <name> <tag>...
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. Works without a store. |

### Take a tag off

```bash
folio tag rm gh/token old work
```

---

## `folio tag ls`

Lists every tag in the store, with how many names carry it. Tags left behind by an item removed
outside Folio (with `pass rm`) are not listed. The items that carry a tag are listed by
[`folio ls --tag <tag>`](#list-the-items-with-a-tag); `folio exec`, `folio shell` and
`folio export` take them with [`--tag <tag>`](#every-entry-with-a-tag).

```
folio tag ls
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. Works without a store. |

### List the tags

```bash
folio tag ls
```

```
rotate-2027 (1)
work (3)
```

---

## `folio note set`

Puts a note on a text or a secret: your own words about it — what it is for, where it came from,
how to renew it. It is written as a git commit message is:

- the **first line**: plain text, 80 characters at most — what `info` and `note ls` show;
- then an empty line;
- then **the rest**: as long as you want, in Markdown.

```
folio note set [-m|--message <text>]... <name>
```

| Option | Meaning |
| --- | --- |
| `-m`, `--message <text>` | The note, instead of stdin: its first line. Given more than once, each further one is a paragraph of the rest. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

Without `--message`, the note is read from stdin, to its end (at a terminal: Ctrl-D). The note
the item had is replaced. Empty lines before and after the note are dropped, and an empty line is
put after the first line when there is none. A first line longer than 80 characters, or with a tab
or another control character in it, is refused, and nothing is changed.

The note is kept in `<name>.note` next to the item and committed to the store's git history. It
is **plain and not signed**, as the names are: never put a secret in one. No passphrase is needed.
A text and a secret of the same name share their note. `<name>` is one item, not a folder.
[`folio info`](#folio-info) shows its first line, [`folio note show`](#folio-note-show) all of it.

The note goes with the item: `mv` and `cp` (of a text or a secret) carry it to the new name, in
place of the note that one had; `rm` removes it once no item of that name is left. `folio backup`
holds it, and `folio export` puts it in the file, plain, for `folio import` to put in the store in
place of the note the item has there. Notes are not loaded by `exec` and `shell`.

### Put a note on an item

```bash
folio note set gh/token -m "Renew before March 2027"
folio info gh/token
```

```
gh/token  (secret)
  ...
  Note:         Renew before March 2027
  ...
```

### A first line, then the rest in Markdown

```bash
folio note set gh/token <<'NOTE'
Renew before March 2027

1. Open **Settings → Developer settings → Tokens**.
2. Regenerate, scope `repo`.

Ask Ana when it fails.
NOTE
folio info gh/token
```

```
gh/token  (secret)
  ...
  Note:         Renew before March 2027  (+4 lines: folio note show gh/token)
  ...
```

### The note goes into an export, and comes back with import

```bash
folio export --secrets -o items.folio gh     # here
folio import --all items.folio               # there
folio note ls
```

```
gh/token: Renew before March 2027
```

### The note is in a backup, and comes back with restore

```bash
folio backup /media/usb
# ... on the new machine:
folio restore /media/usb/backup-…--folio.tar.gz
folio info gh/token                          # its Note: line is as it was
```

---

## `folio note edit`

Opens the note of a text or a secret in `$EDITOR` (`vi` if unset) — or an empty file, when it has
none — and keeps what you save: a first line of plain text, 80 characters at most; an empty line;
then the rest, in Markdown. Saved unchanged or empty, nothing is changed (to take a note off:
[`folio note rm`](#folio-note-rm)). When the first line is too long, Folio says so and asks
whether to edit it again.

```
folio note edit <name>
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. Works without a store. |

### Write or change a note in your editor

```bash
folio note edit gh/token
```

---

## `folio note show`

Prints the note of a text or a secret, all of it, as it was written.

```
folio note show <name>
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. Works without a store. |

### Show a note

```bash
folio note show gh/token
```

```
Renew before March 2027

1. Open **Settings → Developer settings → Tokens**.
2. Regenerate, scope `repo`.

Ask Ana when it fails.
```

---

## `folio note rm`

Takes the note off a text or a secret. It stays in the store's git history.

```
folio note rm <name>
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. Works without a store. |

### Take a note off

```bash
folio note rm gh/token
```

---

## `folio note ls`

Lists every text and secret that has a note, with the note's first line. A note left behind by an
item removed outside Folio (with `pass rm`) is not listed.

```
folio note ls
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. Works without a store. |

### List the notes

```bash
folio note ls
```

```
gh/token: Renew before March 2027
web/home: The site's address
```

---

## `folio ls text`

Lists the texts in the Folio store as a tree: names only. It mirrors `folio ls secret`: the same
tree as `pass ls`, but with the texts instead of the secrets. Signatures (`.txt.sig`) and folders
holding no texts are left out.

```
folio ls text [--flat] [--plain] [--tag <tag>]... [--use <@namespace>] [--from <export> [--file-passphrase-fd <n>] [--key-passphrase-fd <n>]] [<subfolder>]
```

| Option | Meaning |
| --- | --- |
| `--flat` | Full names, one per line, sorted, instead of a tree. |
| `--tag <tag>` | Only the items that carry the tag ([`folio tag add`](#folio-tag-add)); a `#` in front is dropped. Given more than once: those that carry every one. A folder with none is left out. |
| `--use <@namespace>` | Only what is under the namespace (`@app2`, or `@app2/@prod`), named without it, as [`exec --use`](#peel-a-namespace-with---use) names it. A `<subfolder>` is then one under it. |
| `--plain` | No colour, even on a screen. |
| `--from <export>` | List the texts in a file made by `folio export`, not in the store: its path, ending in `.folio`, or its name in `FOLIO_FILE_DIR` (see [An export's path, or its name](#an-exports-path-or-its-name)). gpg asks for the file's passphrase, or uses your key the file is locked to. No store is needed, and none is made or touched; the file is opened in a private temporary folder, removed when `folio` is done. |
| `--file-passphrase-fd <n>` | With `--from`: the file's passphrase, from the first line of file descriptor `<n>`, instead of gpg's prompt. |
| `--key-passphrase-fd <n>` | With `--from`: the passphrase of the export's own key, if one was set on it when it was exported, from the first line of file descriptor `<n>`. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

Only a folder can be listed; a text's own name is refused (use `folio show text` once it exists).
It needs a ready store (`folio init`), unless it lists an export.

### List every text

```bash
folio ls text
```

```
Text Store
├── note
└── web
    ├── home
    └── user
```

### List one folder

```bash
folio ls text web
```

Lists only what is under `web`.

---

## `folio find text`

Lists the texts whose names contain any of the given parts, ignoring case, as a tree: names
only. It mirrors `folio find secret`: `pass find`, for the texts.

```
folio find text [--plain] <part>...
```

| Option | Meaning |
| --- | --- |
| `--plain` | No colour, even on a screen. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

It needs a ready store (`folio init`).

### Find by name

```bash
folio find text home
```

```
Search Terms: home
└── web
    └── home
```

---

## `folio grep text`

Prints the lines of every text that match, each under its text's name. It mirrors
`folio grep secret`: the same loop as `pass grep`, reading the plain texts instead of decrypting
secrets. Secrets are never searched. Signatures are not checked here (`folio show text` will).

```
folio grep text [<grep-option>...] <pattern>
```

| Option | Meaning |
| --- | --- |
| `<grep-option>` | Any option of `grep`, e.g. `-i` to ignore case. |
| `-h`, `--help` | Show the options and stop. Works without a store. In Folio, `-h` is always help, never grep's `-h`. |

It needs a ready store (`folio init`).

### Find by value

```bash
folio grep text jane
```

```
web/user:
jane
```

---

## `folio show text`

Prints a text, after checking its signature: `<name>.txt.sig` must be there, match the text, and
be by the store's key (the first key in `.gpg-id`). Checking needs no passphrase.

```
folio show text [-c|--clip[=<line>]] [--from <export> [--file-passphrase-fd <n>] [--key-passphrase-fd <n>]] <name>
```

| Option | Meaning |
| --- | --- |
| `-c`, `--clip[=<line>]` | Copy the first line, or line `<line>`, to the clipboard and print nothing. **The clipboard is not cleared** afterwards: a text is not a secret. Needs `pbcopy`, `wl-copy` or `xclip`. |
| `--from <export>` | Show the text in a file made by `folio export`, not in the store: its path, ending in `.folio`, or its name in `FOLIO_FILE_DIR` (see [An export's path, or its name](#an-exports-path-or-its-name)). gpg asks for the file's passphrase, or uses your key the file is locked to. No store is needed, and none is made or touched; the file is opened in a private temporary folder, removed when `folio` is done. |
| `--file-passphrase-fd <n>` | With `--from`: the file's passphrase, from the first line of file descriptor `<n>`, instead of gpg's prompt. |
| `--key-passphrase-fd <n>` | With `--from`: the passphrase of the export's own key, if one was set on it when it was exported, from the first line of file descriptor `<n>`. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

Only a text can be shown; a folder or a secret is refused (use `folio show secret` for secrets).
It needs a ready store (`folio init`), unless it shows a text in an export.

### Show a text

```bash
folio show text web/user
```

Prints the text exactly as it was inserted.

### Copy to the clipboard

```bash
folio show text -c web/user
```

Copies the text's first line, once its signature is checked. `--clip=2` copies line 2 instead.

### A text changed outside Folio is not shown

If the signature is missing, does not match, or is by another key — even one you trust — the text
is not printed and the command fails. The message says how to see what changed
(`git diff` / `git log -p` in the store), and how to sign it again if the text is right:

```bash
folio insert text -f -m web/user < ~/.folio/web/user.txt
```

### Show a text in an export file

```bash
folio show text --from app2-prod gh/user
```

Prints `gh/user` from the export, without importing it. Its signature is checked with the
export's own key, the one that signed it when it was exported; a text changed in the file since is
not shown. `-c` works the same.

---

## `folio insert text`

Adds a text to the Folio store. A text is **not a secret**: it is kept plain, not encrypted, as
`<name>.txt` in the same folders as the secrets, and signed with the store's key as
`<name>.txt.sig`, so a changed text can be told. Both are committed to the store's git history.
Signing uses the key's secret half, so gpg may ask for its passphrase.

```
folio insert text [-m|--multiline] [-f|--force] [-t|--text <text>] [--store-passphrase-fd <n>] <name>
```

| Option | Meaning |
| --- | --- |
| `-t`, `--text <text>` | The text itself, instead of asking. |
| `-m`, `--multiline` | The text is several lines; end it with Ctrl-D. Piped in, all of stdin is the text. |
| `-f`, `--force` | Overwrite an existing text without asking. |
| `--store-passphrase-fd <n>` | The store key's passphrase (to sign), from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `-h`, `--help` | Show the options and stop. Works without a store. |

A text and a secret can share a name: `web/github` can be both. At a terminal, it asks before
overwriting a text. **From a script or pipe, it overwrites** (the old one stays in the git
history). If signing fails, nothing is saved and the old text stays. It needs a ready store
(`folio init`).

### Give the text

```bash
folio insert text -t "https://example.com" web/home
```

### Type a text

```bash
folio insert text web/user
```

Asks for the text once, and shows it as you type.

*Interactive — checked by hand, no automated test.*

### Pipe a text in

```bash
whoami | folio insert text web/user
```

Only the first line is the text. For more, use `-m` below.

### Several lines

```bash
folio insert text -m notes/todo < todo.txt
```

All of stdin is the text, kept exactly.

---

## `folio edit text`

Opens a text in `$EDITOR` (`vi` if unset), or adds it if it is new, then signs and commits it. It
mirrors `folio edit secret` (`pass edit`): you edit a temporary copy, removed afterwards, and the
text is saved only if you changed it. Signing may ask for the key's passphrase.

```
folio edit text [--store-passphrase-fd <n>] <name>
```

| Option | Meaning |
| --- | --- |
| `--store-passphrase-fd <n>` | The store key's passphrase (to sign), from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `-h`, `--help` | Show the options and stop. Works without a store. |

**The signature is checked first**, as `folio show text` does: a text changed outside Folio is not
opened, so editing never signs it by accident. If you save it unchanged, it fails with *Text
unchanged.* and nothing is committed. It needs a ready store (`folio init`).

### Edit a text

```bash
folio edit text web/user
```

*Interactive — checked by hand, and tested with a stand-in editor.*

---

## `folio generate text`

Generates a random text, saves, signs and commits it, then prints it. It mirrors
`folio generate secret` (`pass generate`): the same characters and default length. With `--as`,
it is a UUID, hex or a number instead (see [Generate a UUID, hex or a number](#generate-a-uuid-hex-or-a-number)).
It is kept plain, so use it for things like IDs, not passwords. Signing may ask for the key's
passphrase. How it was made is kept with it, so [`folio rotate`](#folio-rotate) can make a new one.

```
folio generate text [-n|--no-symbols] [-i|--in-place|-f|--force] [--store-passphrase-fd <n>] <name> [<length>]
folio generate text --as <uuid|hex|int> [-i|--in-place|-f|--force] [--store-passphrase-fd <n>] [<version|bytes|min-max>] <name>
```

| Option | Meaning |
| --- | --- |
| `<length>` | How many characters. Default 25 (`PASSWORD_STORE_GENERATED_LENGTH`). |
| `--as <type>` | A UUID, hex or a number instead of characters; its argument comes before `<name>`. See [Generate a UUID, hex or a number](#generate-a-uuid-hex-or-a-number). Not with `-n`. |
| `-n`, `--no-symbols` | Letters and digits only. |
| `-i`, `--in-place` | Replace only the first line of an existing text and keep the rest. Its signature is checked first. |
| `-f`, `--force` | Overwrite an existing text without asking. |
| `--store-passphrase-fd <n>` | The store key's passphrase (to sign), from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `-h`, `--help` | Show the options and stop. Works without a store. |

There is no `-c`/`--clip`. **An existing text is only asked about at a terminal.** From a script or
pipe, it is overwritten (the old one stays in the git history).

**Only the value goes to stdout.** The line `The generated … for <name> is:` goes to stderr (and
`-q` leaves it out), so a script gets the value alone: `port=$(folio generate text --as int 1024-65535 app/port)`.

### Generate a text

```bash
folio generate text -n id/session 12
```

Saves a 12-character text of letters and digits as `id/session`, and prints it.

### A UUID

```bash
folio generate text --as uuid app/id
```

Saves a random UUID (version 4) as `app/id`, and prints it.

### A number in a range

```bash
folio generate text --as int 1024-65535 app/port
```

Saves a whole number from 1024 to 65535 as `app/port`, and prints it.

---

## `folio rm text`

Removes a text, or every text in a folder with `-r`, and commits the removal. The text stays in
the store's git history. It mirrors `folio rm secret` (`pass rm`), but **only texts are removed**:
`-r` on a folder keeps the secrets in it.

```
folio rm text [-r|--recursive] [-f|--force] <name>
```

| Option | Meaning |
| --- | --- |
| `-r`, `--recursive` | Remove every text in a folder. |
| `-f`, `--force` | Do not ask. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

At a terminal it asks first. **From a script or pipe, it does not ask.** A name that is both a
text and a folder means the text; end it with `/` for the folder.

### Remove a text

```bash
folio rm text -f mail/work
```

---

## `folio mv text`

Renames or moves a text, or every text in a folder, and commits the change. It mirrors
`folio mv secret` (`pass mv`), but **only texts are moved**: secrets in a moved folder stay where
they are. A signature covers the text, not its name, so a moved text still verifies.

```
folio mv text [-f|--force] <old-name> <new-name>
```

| Option | Meaning |
| --- | --- |
| `-f`, `--force` | Overwrite without asking. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

A `<new-name>` ending in `/`, or an existing folder, is a folder: the text keeps its name inside
it. At a terminal, it asks before overwriting. **From a script or pipe, it overwrites.**

### Rename a text

```bash
folio mv text web/user web/login
```

---

## `folio cp text`

Copies a text, or every text in a folder, and commits the copy. It mirrors `folio cp secret`
(`pass cp`), but **only texts are copied**.

```
folio cp text [-f|--force] <old-name> <new-name>
```

| Option | Meaning |
| --- | --- |
| `-f`, `--force` | Overwrite without asking. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

At a terminal, it asks before overwriting. **From a script or pipe, it overwrites.**

### Copy a text

```bash
folio cp text web/user web/user-copy
```

---

## `folio ls secret`

Lists the secrets in the Folio store as a tree: names only, never their values. It is `pass ls`
without the texts: the same tree, minus `*.txt`/`*.txt.sig` files and folders holding only texts.

```
folio ls secret [--flat] [--plain] [--tag <tag>]... [--use <@namespace>] [--from <export> [--file-passphrase-fd <n>] [--key-passphrase-fd <n>]] [<subfolder>]
```

| Option | Meaning |
| --- | --- |
| `--flat` | Full names, one per line, sorted, instead of a tree. |
| `--tag <tag>` | Only the items that carry the tag ([`folio tag add`](#folio-tag-add)); a `#` in front is dropped. Given more than once: those that carry every one. A folder with none is left out. |
| `--use <@namespace>` | Only what is under the namespace (`@app2`, or `@app2/@prod`), named without it, as [`exec --use`](#peel-a-namespace-with---use) names it. A `<subfolder>` is then one under it. |
| `--plain` | No colour, even on a screen. |
| `--from <export>` | List the secrets in a file made by `folio export`, not in the store: its path, ending in `.folio`, or its name in `FOLIO_FILE_DIR` (see [An export's path, or its name](#an-exports-path-or-its-name)). gpg asks for the file's passphrase, or uses your key the file is locked to. No store is needed, and none is made or touched; the file is opened in a private temporary folder, removed when `folio` is done. |
| `--file-passphrase-fd <n>` | With `--from`: the file's passphrase, from the first line of file descriptor `<n>`, instead of gpg's prompt. |
| `--key-passphrase-fd <n>` | With `--from`: the passphrase of the export's own key, if one was set on it when it was exported, from the first line of file descriptor `<n>`. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

Only a folder can be listed. A secret's own name is refused, because `pass ls <name>` would
print the secret (use `folio show secret` once it exists). The same goes for `pass`'s other
options, such as `-c`. It needs a ready store (`folio init`), unless it lists an export.

### List every secret

```bash
folio ls secret
```

```
Secret Store
├── note
└── web
    └── github
```

### List one folder

```bash
folio ls secret web
```

Lists only what is under `web`.

---

## `folio find secret`

Lists the secrets whose names contain any of the given parts, ignoring case, as a tree. It shows
names only, never values. It is `pass find` without the texts.

```
folio find secret [--plain] <part>...
```

| Option | Meaning |
| --- | --- |
| `--plain` | No colour, even on a screen. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

### Find by name

```bash
folio find secret git
```

```
Search Terms: git
└── web
    └── github
```

---

## `folio grep secret`

Decrypts every secret and prints the lines that match, each under its secret's name. **The
matching lines are secret values, and they are shown on screen.** It is `pass grep`, so gpg may
ask for the key's passphrase.

```
folio grep secret [--store-passphrase-fd <n>] [<grep-option>...] <pattern>
```

| Option | Meaning |
| --- | --- |
| `<grep-option>` | Any option of `grep`, e.g. `-i` to ignore case. |
| `--store-passphrase-fd <n>` | The store key's passphrase, from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `-h`, `--help` | Show the options and stop. Works without a store. In Folio, `-h` is always help, never grep's `-h`. |

### Find by value

```bash
folio grep secret jane
```

```
web/github:
user: jane
```

---

## `folio show secret`

Decrypts a secret and prints it, or copies it to the clipboard. It is `pass show`, so gpg may
ask for the key's passphrase.

```
folio show secret [-c|--clip[=<line>]] [--store-passphrase-fd <n>] [--from <export> [--file-passphrase-fd <n>] [--key-passphrase-fd <n>]] <name>
```

| Option | Meaning |
| --- | --- |
| `-c`, `--clip[=<line>]` | Copy the first line, or line `<line>`, to the clipboard and print nothing. The clipboard is cleared after 45 seconds (`PASSWORD_STORE_CLIP_TIME`). Needs `pbcopy`, `wl-copy` or `xclip`. |
| `--store-passphrase-fd <n>` | Without `--from`: the store key's passphrase, from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `--from <export>` | Show the secret in a file made by `folio export`, not in the store: its path, ending in `.folio`, or its name in `FOLIO_FILE_DIR` (see [An export's path, or its name](#an-exports-path-or-its-name)). gpg asks for the file's passphrase, or uses your key the file is locked to. No store is needed, and none is made or touched; the file is opened in a private temporary folder, removed when `folio` is done. |
| `--file-passphrase-fd <n>` | With `--from`: the file's passphrase, from the first line of file descriptor `<n>`, instead of gpg's prompt. |
| `--key-passphrase-fd <n>` | With `--from`: the passphrase of the export's own key, if one was set on it when it was exported, from the first line of file descriptor `<n>`. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

Only a secret can be shown. A folder is refused, because `pass show <folder>` would list it
(use `folio ls secret`). `pass`'s `--qrcode` is not offered (`-q` is [`--quiet`](#just-the-output)). It needs a ready store
(`folio init`), unless it shows a secret in an export.

### Print a secret

```bash
folio show secret web/github
```

Prints the whole secret, every line of it.

### Copy to the clipboard

```bash
folio show secret -c web/github
```

Copies the secret's first line without showing it, and says when the clipboard will clear. As in
`pass`, a secret's first line is its password.

### Copy one line

```bash
folio show secret --clip=2 note
```

Copies only line 2 of `note`, e.g. the user name kept under a password.

### Show a secret in an export file

```bash
folio show secret --from app2-prod gh/token
folio show secret -c --from app2-prod gh/token
```

Prints (or copies) `gh/token` from the export, without importing it: it is decrypted with the
export's own key, in the file. Your keyring and store are not used.

---

## `folio insert secret`

Adds a secret to the Folio store, encrypted with the store's key, and commits it to the store's git
history. It is a plain `pass` entry, so `PASSWORD_STORE_DIR=~/.folio pass show <name>` reads it too.

```
folio insert secret [-m|--multiline] [-f|--force] <name>
```

| Option | Meaning |
| --- | --- |
| `-m`, `--multiline` | The secret is several lines; end it with Ctrl-D. |
| `-f`, `--force` | Overwrite an existing secret without asking. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

Everything except `--help` goes straight to `pass insert`, so it behaves exactly like `pass`.
`pass`'s `-e`/`--echo` is refused: it would show the secret on screen. The secret is never taken
as an argument. It needs a ready store (`folio init`).

### Type a secret

```bash
folio insert secret web/github
```

Asks for the secret twice, without echo. If `web/github` already exists, asks before overwriting it.

*Interactive — checked by hand, no automated test.*

### Pipe a secret in

```bash
printf '%s\n%s\n' "$value" "$value" | folio insert secret web/github
```

As at the prompt, the secret is given twice — one per line — and must match. Nothing is asked:
**an existing secret is overwritten**, as `pass insert` does (the old one stays in the store's git
history). For a single copy, use `-m` below.

### Several lines

```bash
folio insert secret -m note < note.txt
```

All of stdin is the secret.

---

## `folio edit secret`

Opens a secret in `$EDITOR` (vi if unset), or adds it if it is new, and commits the change. It
is `pass edit`: the secret is decrypted to a temporary file for the editor, in `/dev/shm` (a RAM
disk) where there is one, and removed afterwards. Without `/dev/shm` (macOS), `pass` warns and
asks first. If you save it unchanged, nothing is committed.

```
folio edit secret [--store-passphrase-fd <n>] <name>
```

| Option | Meaning |
| --- | --- |
| `--store-passphrase-fd <n>` | The store key's passphrase, from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `-h`, `--help` | Show the options and stop. Works without a store. |

### Edit a secret

```bash
folio edit secret web/github
```

*Interactive — checked by hand, and tested with a stand-in editor.*

---

## `folio generate secret`

Generates a random secret, saves and commits it, then prints it, or copies it with `-c`. It is
made as `pass generate` makes one (the same characters and default length) — or with `--as`, a
UUID, hex or a number (see [Generate a UUID, hex or a number](#generate-a-uuid-hex-or-a-number)) —
and Folio gives it to `pass insert`. How it was made is kept with it, so [`folio rotate`](#folio-rotate) can make a new one.

```
folio generate secret [-n|--no-symbols] [-c|--clip] [-i|--in-place|-f|--force] [--store-passphrase-fd <n>] <name> [<length>]
folio generate secret --as <uuid|hex|int> [-c|--clip] [-i|--in-place|-f|--force] [--store-passphrase-fd <n>] [<version|bytes|min-max>] <name>
```

| Option | Meaning |
| --- | --- |
| `<length>` | How many characters. Default 25 (`PASSWORD_STORE_GENERATED_LENGTH`). |
| `--as <type>` | A UUID, hex or a number instead of characters; its argument comes before `<name>`. See [Generate a UUID, hex or a number](#generate-a-uuid-hex-or-a-number). Not with `-n`. |
| `-n`, `--no-symbols` | Letters and digits only. |
| `-c`, `--clip` | Copy the secret to the clipboard instead of printing it. It is cleared after 45 seconds. Needs `pbcopy`, `wl-copy` or `xclip`. |
| `-i`, `--in-place` | Replace only the first line of an existing secret and keep the rest. |
| `-f`, `--force` | Overwrite an existing secret without asking. |
| `--store-passphrase-fd <n>` | The store key's passphrase (needed by `--in-place`, to read the rest), from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `-h`, `--help` | Show the options and stop. Works without a store. |

`pass`'s `--qrcode` is not offered (`-q` is [`--quiet`](#just-the-output)). **An existing secret is only asked about at a
terminal.** From a script or pipe, it is overwritten (the old one stays in the git history).

**Only the value goes to stdout.** The line `The generated … for <name> is:` goes to stderr (and
`-q` leaves it out), so a script gets the value alone: `key=$(folio generate secret --as hex app/key)`.

### Generate a secret

```bash
folio generate secret -n api 12
```

Saves a 12-character secret of letters and digits as `api`, and prints it.

### Copy to the clipboard

```bash
folio generate secret -c api
```

Saves the new secret and copies it without showing it.

### A hex key

```bash
folio generate secret --as hex 32 app/session
```

Saves 32 random bytes, written as 64 hex digits (as `openssl rand -hex 32` gives), as
`app/session`, and prints them.

---

## Generate a UUID, hex or a number

`folio generate text` and `folio generate secret` take `--as <type>` for a value other than random
characters. What the type takes comes before `<name>`:

| `--as` | Its argument | Gives |
| --- | --- | --- |
| `uuid` | `[<version>]`: `1`, `2`, `4` (the default), `6`, `7` or `8` | A UUID of that version. |
| `uuid` | `3:<namespace>:<name>` or `5:<namespace>:<name>` | The name-based UUID of `<name>` (MD5 for 3, SHA-1 for 5). `<namespace>` is `dns`, `url`, `oid`, `x500` or a UUID. Always the same for the same two, so it is never rotated. |
| `hex` | `[<bytes>]`: 1 to 1024, default 32 | That many random bytes, written as hex (twice as many digits). |
| `int` | `<min>-<max>`: whole numbers from 0 | A whole number from `<min>` to `<max>`, both included, each as likely. |

The `<name>` is always needed: `--as uuid 4` alone is refused, not saved as a UUID named `4`.

```bash
folio generate text   --as uuid 7 order/id
folio generate text   --as uuid 5:dns:example.com site/id
folio generate secret --as hex 16 app/salt
folio generate text   --as int 1-6 dice
```

The time-based UUIDs (1, 2, 6, 7) take the time in seconds, with 3 random digits as its
milliseconds (`date` gives no finer time on macOS), so two made in the same second do not sort in
the order they were made. Their node is random, never the machine's MAC address. Version 2 holds
your user id (`id -u`). The values come from `/dev/urandom`; the name-based ones are hashed by
`gpg`.

**How each item was made — its recipe — is kept** in `<name>.txt.gen` (a text) or `<name>.gpg.gen`
(a secret) next to it: one line, plain, never the value, such as `hex 32` or
`chars 25 [:punct:][:alnum:]` for one made without `--as`. A text and a secret of the same name
each have their own. It goes with the item: `mv` and `cp` carry it, `rm` removes it, `backup`
holds it, and `export` puts it in the file for `import`. [`folio info`](#folio-info) shows it.

---

## `folio rotate`

Makes a new value for a text or a secret made by `folio generate`, the way it was made then (its
recipe): the same characters and length, or the same `--as`. Only the first line is replaced; the
rest is kept. It prints the new value, or with `-c` (a secret only) copies it.

```
folio rotate [text|secret] [-c|--clip] [--store-passphrase-fd <n>] <name>
```

| Option | Meaning |
| --- | --- |
| `text`, `secret` | Which one to rotate. Needed only when `<name>` is both a text and a secret. |
| `-c`, `--clip` | Copy the new secret to the clipboard instead of printing it. It is cleared after 45 seconds. Needs `pbcopy`, `wl-copy` or `xclip`. |
| `--store-passphrase-fd <n>` | The store key's passphrase (to sign a text, or to keep a secret's other lines), from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `-h`, `--help` | Show the options and stop. Works without a store. |

It is refused for an item that has no recipe (one you typed in: generate it once with `-i` to
give it one), for a name-based UUID (v3, v5: always the same), and for a recipe changed outside
Folio into one it does not know. A text's signature is checked first, as for `generate -i`. The
characters come from the recipe, not from `PASSWORD_STORE_CHARACTER_SET` as it is now.

### Rotate a secret

```bash
folio rotate app/session
```

Replaces the first line of `app/session` with 32 new random bytes as hex, keeps the other lines,
and prints it.

### Copy the new secret to the clipboard

```bash
folio rotate -c app/key
```

Makes a new value for `app/key` and copies it without showing it.

---

## `folio rm secret`

Removes a secret, or a folder with `-r`, and commits the removal. The secret stays in the store's
git history. It is `pass rm`.

```
folio rm secret [-r|--recursive] [-f|--force] <name>
```

| Option | Meaning |
| --- | --- |
| `-r`, `--recursive` | Remove a folder and everything in it. |
| `-f`, `--force` | Do not ask. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

At a terminal it asks first. **From a script or pipe, it does not ask.** On a folder, `-r` removes
everything in it, **texts included** — `pass` acts on the whole folder. (`folio rm text -r` removes
only the texts.)

### Remove a secret

```bash
folio rm secret -f mail/work
```

---

## `folio mv secret`

Renames or moves a secret or a folder, and commits the change. It is `pass mv`.

```
folio mv secret [-f|--force] <old-name> <new-name>
```

| Option | Meaning |
| --- | --- |
| `-f`, `--force` | Overwrite without asking. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

A `<new-name>` ending in `/` is a folder: the secret keeps its name inside it. At a terminal, it
asks before overwriting. **From a script or pipe, it overwrites.** A folder moves with everything
in it, **texts included**.

### Rename a secret

```bash
folio mv secret web/github web/gh
```

---

## `folio cp secret`

Copies a secret or a folder, and commits the copy. It is `pass cp`.

```
folio cp secret [-f|--force] <old-name> <new-name>
```

| Option | Meaning |
| --- | --- |
| `-f`, `--force` | Overwrite without asking. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

At a terminal, it asks before overwriting. **From a script or pipe, it overwrites.** A folder is
copied with everything in it, **texts included**.

### Copy a secret

```bash
folio cp secret web/github web/github-copy
```

---

## Feeding a command: contract, store and namespaces

> **Experimental:** `--use` may change in a later version.

`folio exec` and `folio shell` hand items to a command as environment variables. Three pieces
decide what it gets, and each can be written by someone else:

| Piece | What it says | Who writes it |
| --- | --- | --- |
| A **vars file** (`--vars`) | The contract: which variables the command needs, by its own names, and where each comes from. | The command's side — committed with the app or the deploy script. |
| The **store**, or a **`.folio` file** (`--from`) | The values. | You; or a supplier, who exports one file per environment with `folio export`. |
| A **namespace** and **`--use`** | The last-mile choice: which variant, out of what was handed over. | Whoever runs the command, at run time. |

### How a run is worked out

1. **The source.** The store, or with `--from`, the opened `.folio` file — laid out like a store.
2. **The layers.** The entries, `--all` and `--use`, **in the order typed**. With a `--use`, they
   are laid over a private copy of the source (see [Peel a namespace with
   --use](#peel-a-namespace-with---use)): `--use @app2/@prod` puts every item under it where it
   would be without `@app2/@prod/`. Where two layers give the same item, **the last one wins**.
3. **The variables.** Each layer's items, named by their path ([Variable
   names](#folio-exec)); then each `VAR=<name>` picks from what the layers made (or the store),
   and wins. The item keeps its own variable too.
4. **The vars files**, when given — **after** every layer. Each line is made in order: `${NAME}`
   sees the earlier lines, then the layers' variables, then your environment; `@{name}` reads the
   source through any `--use`. **The command gets only what the vars files set**: the layers only
   feed them.
5. **Read, then run.** Every value is read and checked; the copy and any opened file are removed;
   then the command runs. Nothing is kept on disk.

Without `--vars`, the command gets the layers' variables (step 3). With it, the file decides
(step 4), and the layers are what it is fed from.

### One contract, two environments, two places

The store:

```
server/port                       (T)  22
@app2/@prod/server/{db, user}     (T)
@app2/@prod/server/password       (S)
@app2/@staging/server/{db, user}  (T)
@app2/@staging/server/port        (T)  2222
@app2/@staging/server/password    (S)
```

The contract, written once for the app:

```bash
# server.vars
DB_USER=@{server/user}
PGPASSWORD=${SERVER_PASSWORD}
DB_URL=postgres://${SERVER_USER}@${SERVER_DB}:${SERVER_PORT:-5432}/app
```

Here, from the store, choosing the environment with `--use`:

```bash
folio exec --secrets --vars server.vars server --use @app2/@prod    -- ./deploy.sh
folio exec --secrets --vars server.vars server --use @app2/@staging -- ./deploy.sh
```

`./deploy.sh` gets `DB_USER`, `PGPASSWORD` and `DB_URL` — `postgres://deploy@db.prod:22/app` for
prod, with the shared port, and `…db.stg:2222…` for staging, whose own port wins as it comes later.

There — a booth, a CI runner — from one file per environment, with no store:

```bash
folio export --secrets server --use @app2/@prod -o app2-prod.folio      # here
folio exec --from app2-prod.folio --secrets --vars server.vars --all -- ./deploy.sh   # there
```

The file holds `server/{port, db, user, password}` and nothing of staging; `--all` feeds them all
to the contract. The same `server.vars` works in both places.

---

## `folio exec`

Runs a command with entries from the Folio store as environment variables, the way `op run` and
`aws-vault exec` do. Texts load by default; secrets load only with `--secrets`. Values never go
on a command line, into a file, or on the screen.

```
folio exec [-s|--secrets] [-a|--all] [-n|--names|--debug|--confirm] [--plain]
           [--tag <tag>]... [--use <@namespace>]... [--vars <file>]... [--store-passphrase-fd <n>]
           [--from <export> [--file-passphrase-fd <n>] [--key-passphrase-fd <n>]]
           [--restart|--restart-on-failure [--restart-delay <seconds>]
            | --every <interval> | --cron <expression>]
           [--detach --log <file> [--pid-file <file>]] <entry>... -- <command> [<arg>...]
```

| Option | Meaning |
| --- | --- |
| `-s`, `--secrets` | Also load secrets. Without it, a secret named directly is refused, and the secrets in a folder are left out, with a note on stderr saying how many. |
| `-a`, `--all` | Load every entry outside the namespaces (top `@` folders), where it is typed among the entries: `--all @nawa` lays `@nawa` over it, `@nawa --all` lays it over `@nawa`. With `--vars`, it only feeds the file. With it, `<entry>` is optional. See [What --all does](#what---all-does-with-and-without-a-vars-file). |
| `-n`, `--names` | Only show which variable would get which entry, in the order they are set, marked (S)ecret or (T)ext — on a screen, coloured and with 🔑/📄 as in `folio ls` (`🔑gh/token`) — and stop. With `--vars`, the entries that only feed the files follow, under `Only for the vars files`; with `--use`, a peeled one says where it came from. Nothing is read or decrypted (no passphrase, no signature check), and the command, if given, does not run. With `--from`, the file is still opened to see what is in it. |
| `--debug` | Show the same as `--names`, on stderr, then run the command. The names are shown before any value is read. Not with `--names`. |
| `--confirm` | Show the same as `--debug`, then ask `run <command>? [y/N]` and run it only on yes. Asked and answered on the terminal (`/dev/tty`), never stdin, which stays the command's; with no terminal it refuses. No value is read or decrypted, and the store key is not unlocked (`--store-passphrase-fd`), before the yes; a `--from` file is opened first, to show its names. |
| `--plain` | With `--names`, `--debug` or `--confirm`: mark secrets (S) and texts (T), with no colour, even on a screen. |
| `--tag <tag>` | Load every entry outside the namespaces that carries the tag ([`folio tag add`](#folio-tag-add)); a `#` in front is dropped. It is `--all`, with only those, where it is typed among the entries. Can be given more than once: the entries that carry any of them. With it, `<entry>` is optional. See [Every entry with a tag](#every-entry-with-a-tag). |
| `--use <@namespace>` | Take every entry under `<@namespace>` as if it were not in the path: `@prod/server/user` is `server/user`. Only namespaces, from the front (`@app2/@prod`). Where it is typed among the entries; can be given more than once. With it, `<entry>` is optional. See [Peel a namespace with --use](#peel-a-namespace-with---use). Experimental: it may change. |
| `--vars <file>` | Set the variables a vars file says: constants, values from your environment, entries, with fallbacks. Can be given more than once. With it, `<entry>` is optional, and the entries only feed it. See [From a vars file](#from-a-vars-file). |
| `--from <export>` | Take the entries from a file made by `folio export`, not from the store: its path, ending in `.folio`, or its name in `FOLIO_FILE_DIR` (see [An export's path, or its name](#an-exports-path-or-its-name)). No store is needed, and none is made or touched. See [From an export file](#from-an-export-file). |
| `--file-passphrase-fd <n>` | With `--from`: the file's passphrase, from the first line of file descriptor `<n>`, e.g. `--file-passphrase-fd 3 3< pass.txt`. stdin stays the command's. |
| `--key-passphrase-fd <n>` | With `--from`: the passphrase of the export's own key, if one was set on it when it was exported, from the first line of file descriptor `<n>`, instead of gpg's prompt. |
| `--store-passphrase-fd <n>` | Without `--from`: the store key's passphrase (to read the secrets), from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `--restart` | Run the command again whenever it exits, with the values read once at the start. See [Run it again: --restart](#run-it-again---restart). |
| `--restart-on-failure` | The same, only when it exits with a status other than 0; a 0 ends it. |
| `--restart-delay <seconds>` | With `--restart` or `--restart-on-failure`: the first wait before a run again, 1 by default. It doubles after each run shorter than 10 seconds, up to 60 (or `<seconds>`, if more), and is `<seconds>` again after a longer one. |
| `--every <interval>` | Run the command again `<interval>` after each run ends, whatever its status: a number of seconds, or with `s`, `m`, `h` or `d` after it (`90`, `30m`, `1h`, `1d`). Not with `--restart` or `--restart-on-failure`. See [Run it every so often: --every](#run-it-every-so-often---every). |
| `--cron <expression>` | Run the command at the times a cron expression says, as in a crontab: `'*/15 9-17 * * mon-fri'`, `@daily`. Only one of `--restart`, `--restart-on-failure`, `--every` and `--cron`. See [Run it at set times: --cron](#run-it-at-set-times---cron). |
| `--detach` | With `--restart`, `--restart-on-failure`, `--every` or `--cron`: once every value is read (and the passphrase asked), go on in the background and give the prompt back. Needs `--log`. See [In the background: --detach](#in-the-background---detach). |
| `--log <file>` | With `--detach`: where the command's output and Folio's notes go, added to the end. Made private (`600`) when it is new. |
| `--pid-file <file>` | With `--detach`: write the background Folio's pid there; removed when it ends. Refused when the pid in it still runs. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

An `<entry>` is one of:

| Form | Loads |
| --- | --- |
| `<name>` | One text (or, with `--secrets`, one secret). |
| `<folder>` | Every text under the folder, at any depth; with `--secrets`, every secret too. |
| `VAR=<name>` | One entry, as the variable `VAR`, exactly as written. |

At least one `<entry>` is needed, unless `--all`, `--tag`, `--use` or `--vars` is given; the whole store is never loaded by
default. The `--` is
needed, and everything after it is the command, which Folio never parses. It needs a ready store
(`folio init`), unless the entries come from a file with `--from`.

**Variable names.** An entry's name comes from its full path in the store — with `--use`, its
path once the namespace is peeled off — whatever was selected:

1. A namespace — a top folder whose name starts with `@` — is removed.
2. `/`, `-` and `.` turn into `_`.
3. It is uppercased.

| Entry | Variable |
| --- | --- |
| `gh/token` | `GH_TOKEN` |
| `git/user_name` | `GIT_USER_NAME` |
| `gh/api-key` | `GH_API_KEY` |
| `db/host.name` | `DB_HOST_NAME` |
| `@nawa/gh/token` | `GH_TOKEN` |

Namespaces can nest from the front of the path — `@app2/@prod/server/user` — but the rule removes
only the top one: the entries under a nested namespace are left out, with a note to add
`--use @app2/@prod`, which peels the whole prefix (see [Peel a namespace with
--use](#peel-a-namespace-with---use)). Folio makes no name with an `@` after a folder without one
(see [Names](#names)); in one made with plain `pass`, `@` is an ordinary character:
`gh/@work/token` would be `GH_@WORK_TOKEN`, which is not a valid variable name (see below).

The variables are worked out in this order:

1. **The selections.** Entries, folders, `--all` and `--use` are expanded in the order typed. A
   later selection overrides an earlier one; this is how a namespace layers over shared entries.
2. **The rule.** Every item they selected is named by its path, as above. Where two selections
   give the same variable, the later one wins. Two items of **one** selection giving the same
   variable are refused, as which one won would be down to the order of their names:
   `--use @app2` holding both `@prod/server/user` and `@staging/server/user` (both `SERVER_USER`)
   says to pick one, e.g. `--use @app2/@prod`; `a/b` and `a_b` in one folder — or `api-key` and
   `api_key` — say to give one a `VAR=<name>` or rename it.
3. **Explicit names last.** Each `VAR=<name>`, wherever it is typed, takes `<name>` as it is
   after the selections — with `--use`, `server/user` can be one it peeled — or, if they did not
   select it, from the store. It wins over any variable of the same name. Its item keeps the
   variable the rule gave it, if any: `PORT=server/port server` gives both `PORT` and
   `SERVER_PORT`. `VAR` must be a valid name (`^[A-Za-z_][A-Za-z0-9_]*$`), or the command is
   refused. If two of them give the same `VAR`, the later one wins.

A derived name that is still not a valid variable name (one starting with a digit: `2fa` is
`2FA`; or, from a name made with plain `pass`, `GH_API+KEY`) is **left out with a warning** that names the entry and suggests `VAR=<name>`. A selection
that matches no entry is an error, and so is a run that would load nothing at all.

**Refused**, before anything runs: a path that is both a text and a secret
(`gh/token.txt` and `gh/token.gpg`) when both would load, and a `VAR=<name>` pointing at such a
path. Without `--secrets` only the text loads, so there is no conflict. Also refused: a name bash
or Folio keeps for itself, such as `RANDOM` or `UID` (an entry `random` would give it), since the
command would not get the value; load it under another name with `VAR=<name>`.

**Values.** An entry's whole content, with trailing newlines removed (as `$(pass show x)` gives
it), so multi-line values such as keys come through whole. Each text's signature is checked as
in `folio show text`; each secret is decrypted with `pass show`, so gpg may ask for the key's
passphrase. **All or nothing:** every entry is checked and read before the command starts; if one
fails, the command does not run and Folio exits 1.

**The command** replaces Folio (`exec`), so its exit status, signals and input/output are its own
(with `--restart`, `--every` or `--cron`, Folio stays, to run it again: see [Run it again:
--restart](#run-it-again---restart)).
It gets the caller's environment plus the loaded variables, which override any of the same name.
Folio's own `PASSWORD_STORE_DIR` is not passed on: the caller's value is put back, or it is unset.
It runs as typed, **without a shell**: for `$VAR`, pipes or `&&`, run one —
`folio exec gh -- sh -c 'echo "$GH_USER"'`. A command that is not there (on the `PATH` it gets,
which a loaded `PATH` sets) is said plainly, with exit status 127, as a shell does; typed in
quotes as for a shell (`-- 'echo $GH_USER'`), the message says to use `sh -c`.

### Run a command with texts

```bash
folio exec git -- git commit
```

Runs `git commit` with every text under `git/` set, e.g. `git/user_name` as `GIT_USER_NAME`.

### Add secrets

```bash
folio exec --secrets gh -- gh repo list
```

Also loads the secrets under `gh/`, e.g. `gh/token` as `GH_TOKEN`.

### Layer a namespace

```bash
folio exec --secrets gh @nawa -- gh repo list
```

Loads `gh/`, then everything in `@nawa/` over it: `@nawa/gh/token` gives `GH_TOKEN`, replacing
`gh/token`'s. `folio exec @nawa -- cmd` alone loads only what is in the namespace.

### Load everything

```bash
folio exec --all --secrets @nawa -- ./deploy
```

Loads every text and secret outside the namespaces, then `@nawa/` over them. Without
`--secrets`, only the texts, with a note saying how many secrets were left out.

### Every entry with a tag

```
gh/user            (T)  #work
gh/note            (T)
gh/token           (S)  #work
web/home           (T)  #work #public
web/user           (T)  #public
@prod/server/user  (T)  #work
@prod/server/db    (T)
```

`--tag <tag>` loads every entry that carries the tag: it is `--all`, with only those. Like
`--all`, it stays outside the namespaces, and secrets load only with `--secrets`:

```bash
folio exec --tag work -- ./build.sh             # GH_USER and WEB_HOME
folio exec --secrets --tag work -- ./build.sh   # and GH_TOKEN
```

```
folio exec: left out 1 secret(s) with tag work in the store; add --secrets to load them.
```

It adds to the entries typed, and does not narrow them:

```bash
folio exec gh --tag public -- ./build.sh        # all of gh, and WEB_HOME and WEB_USER
```

Given more than once, the entries that carry any of the tags load:

```bash
folio exec --tag work --tag public -- ./build.sh   # GH_USER, WEB_HOME and WEB_USER
```

It is taken where it is typed among the entries, `--all` and `--use`, and the last one wins. With
a `server/user` tagged `work` in the store too:

```bash
folio exec --tag work --use @prod -- ./deploy.sh   # SERVER_USER is @prod's
folio exec --use @prod --tag work -- ./deploy.sh   # SERVER_USER is the store's own
```

Only the `.tags` files are read to tell, so `--names`, `--debug` and `--confirm` show the same
entries without reading a value, and `--from <export>` works too: an export carries its items'
tags. When nothing carries the tag, nothing runs:

```
folio: exec: the store has no entries with tag nope to load.
```

### Peel a namespace with --use

> **Experimental:** `--use` may change in a later version.

```
server/port                       (T)  22
@app2/@prod/server/{db, user}     (T)
@app2/@prod/server/password       (S)
@app2/@staging/server/{db, user}  (T)
@app2/@staging/server/port        (T)  2222
@app2/@staging/server/password    (S)
```

```bash
folio exec --secrets server --use @app2/@prod -- ./deploy.sh
```

`--use @app2/@prod` takes every entry under `@app2/@prod` as if `@app2/@prod/` were not in its
path: `@app2/@prod/server/user` is `server/user`, so `SERVER_USER`. Only namespaces peel, and only
from the front: `--use @app2/server` is refused, and so is `--use @app2 --use @prod` when there is
no top `@prod` — each `--use` names the whole prefix. It is a change of path, not only of name:
a vars file's `@{server/user}` reads `@app2/@prod/server/user` too.

Entries, `--all` and `--use` are laid over each other in the order typed, and the last one wins
where two give the same entry:

| Typed | `SERVER_PORT` |
| --- | --- |
| `server --use @app2/@staging` | `2222`, staging's |
| `--use @app2/@staging server` | `22`, the shared one |
| `--all --use @app2/@staging` | `2222` |

`--names` says where a peeled one came from:

```
SERVER_PORT <- server/port(T)
SERVER_DB   <- server/db(T)  (--use: @app2/@prod/server/db)
SERVER_USER <- server/user(T)  (--use: @app2/@prod/server/user)
```

Nothing is changed in the store. The entries are read from a view of it — a private temporary
copy (`700`) of the store's files, its `.git` left out, with each layer laid over it — removed
before the command starts. Only files are copied: a secret stays encrypted until it is read, as
from the store.

### What --all does, with and without a vars file

`--all` takes every item outside the namespaces (the top `@` folders), **where it is typed** among
the entries — so it is also an overlay control: before a `--use`, the peeled items win; after it,
the shared ones do.

**Without `--vars`**, it selects: the command gets every item outside the namespaces.

```bash
folio exec --all -- ./app                                # everything outside the namespaces
folio exec --all --use @app2/@staging -- ./app           # SERVER_PORT=2222: staging's, laid last
folio exec --use @app2/@staging --all -- ./app           # SERVER_PORT=22: the shared one, laid last
```

**With `--vars`**, the file selects, and `--all` gives nothing to the command itself. It still
does two things:

1. **Order.** It decides whether the shared items sit under or over the peeled ones, and so what
   the file's `@{…}` reads.
2. **Inputs for `${NAME}`.** Every item outside the namespaces is there for the file by its
   variable name — `${GH_USER}` for `gh/user`. (`@{gh/user}` needs no `--all`: it reads the store.)

```bash
# app.vars
OWNER=${GH_USER}
PORT=@{server/port}
```

```bash
folio exec --vars app.vars --all -- ./app                          # OWNER=other  PORT=22
folio exec --vars app.vars --all --use @app2/@staging -- ./app     # PORT=2222
folio exec --vars app.vars --use @app2/@staging --all -- ./app     # PORT=22
```

`./app` gets `OWNER` and `PORT` only — not `GH_USER` or the rest. Without `--all`, `OWNER` would be
empty: nothing else feeds `${GH_USER}`. When a vars file uses no `${…}` from the store and there is
no `--use` to order against, `--all` beside it changes nothing.

### Check the names first

```bash
folio exec --names --secrets gh @nawa -- gh repo list
```

```
GH_TOKEN <- @nawa/gh/token(S)
GH_USER  <- @nawa/gh/user(T)
```

Shows what the command would get, without running it. Warnings and notes still show on stderr.

To see the same and run it, use `--debug` (the names go to stderr, so the command's output stays
clean); to see it and be asked first, `--confirm`:

```bash
folio exec --confirm --secrets gh @nawa -- gh repo list
```

```
GH_TOKEN <- @nawa/gh/token(S)
GH_USER  <- @nawa/gh/user(T)
folio exec: run gh? [y/N]
```

### Pick the variable name

```bash
folio exec --secrets GITHUB_TOKEN=gh/token gh -- ./deploy
```

Sets `GITHUB_TOKEN` from `gh/token`, and loads all of `gh/` by the rule — `gh/token` also as
`GH_TOKEN`. Without `gh`, only `GITHUB_TOKEN` is set: a `VAR=<name>` on its own selects nothing
else.

### From a vars file

Write down once what a command needs, and where each value comes from:

```bash
# prod-deploy.vars
LOG_LEVEL=debug                                     # a constant
HOST_NAME=${HOSTNAME:-localhost}                    # from your environment, else a constant
GH_TOKEN=@{gh/token:-none}                          # a secret, else a constant
DB_URL=postgres://@{prod/db/user}:@{prod/db/pass}@${DB_HOST:-db}:5432/app
@{atlassian/*}                                      # every entry under atlassian/, named by its path
```

```bash
folio exec -s --vars prod-deploy.vars -- ./deploy
```

Each line is one of:

| Line | Sets |
| --- | --- |
| `VAR=<value>` | `VAR`, to the value: text, with any number of `${NAME}` and `@{name}` put in. |
| `@{name}` | The text or secret `name`, as a variable named by its path (as an `<entry>` is: `@{gh/token}` gives `GH_TOKEN`). |
| `@{folder/*}` | Every entry under `folder`, each named by its path; `@{@prod/*}` for a namespace. |
| `@{=name}`, `@{=name:-<fallback>}` | The variable `name` is by its path (`@{=gh/token}` gives `GH_TOKEN`): as it is set already, else the entry, else the fallback. See [The environment first, then the store](#the-environment-first-then-the-store). |
| `@{=folder/*}` | Every entry under `folder`, each named by its path: its variable as it is set already, else the entry. |

In a value:

| Write | For |
| --- | --- |
| `${NAME}` | The variable `NAME`: set by an earlier line, else by the entries, `--all` and `--use` typed, else from your environment. Empty when it is none of them. |
| `@{name}` | The text or secret `name`. One that is not there stops everything. |
| `${NAME:-<fallback>}`, `@{name:-<fallback>}` | The same, but the fallback when the variable is unset or empty, or the entry is not there. A fallback is a value too, so they chain, either way round: `${GH_TOKEN:-@{gh/token}}`, `@{gh/token:-${GH_TOKEN:-none}}`. A fallback is only made when needed: `${GH_TOKEN:-@{gh/token}}` reads nothing from the store when `GH_TOKEN` is set. |
| `@{=name}`, `@{=name:-<fallback>}` | The variable `name` is by its path when it is set, else the entry, else the fallback: `@{=gh/token}` is `${GH_TOKEN:-@{gh/token}}`, but its `$GH_TOKEN` is set by an earlier line or your environment, never by the entries, `--all` and `--use` (they are the store's side, which `@{gh/token}` reads). |
| `'…'` | Text as it is: `'${HOME}'` is `${HOME}`. |
| `"…"` | Text with its blanks kept; `${…}` and `@{…}` are still put in. |
| `\` | The next character as it is: `\$`, `\@{`, `\}`, `\#`, `\\`. |

Blank lines, and comments — `#` at the start of a line, or after a blank (`#ff0000` is a value)
— are left out, and so are the blanks around a value. Nothing in a vars file ever runs: it is read
by Folio a character at a time, never handed to a shell; `$(…)`, `` ` `` and any other use of `$`
are refused.

A mistake stops everything before anything is read, saying the file and line:

```
folio: exec: prod-deploy.vars:4: 'prod/db/pas' is not a text or secret in the store, and there is no fallback.
```

So does a secret without `--secrets`, wherever it is in the file — also in a fallback that is not
needed today, so a forgotten `-s` never slips through as a fallback — and an `@{folder/*}` with a
secret under it (typed on the command line, a folder's secrets are left out with a note instead).

Lines are set in order, a later one overriding an earlier one. With several `--vars`, a later file
overrides an earlier one. The value goes only to the command, as any entry's does.

**The file is the contract.** It is made after the entries, `--all` and `--use` typed, and they
only feed it: its `${NAME}` sees them, its `@{name}` reads through any `--use`, but the command
gets only the variables the vars files set. So one file, written for what the command needs, can
be fed a different environment each time (the whole picture: [Feeding a
command](#feeding-a-command-contract-store-and-namespaces)):

```bash
# server.vars — what the app needs, by its own names
DB_USER=@{server/user}
PGPASSWORD=${SERVER_PASSWORD}
DB_URL=postgres://${SERVER_USER}@${SERVER_DB}:${SERVER_PORT:-5432}/app
```

```bash
folio exec --secrets --vars server.vars server --use @app2/@prod    -- ./deploy.sh
folio exec --secrets --vars server.vars server --use @app2/@staging -- ./deploy.sh
```

`./deploy.sh` gets `DB_USER`, `PGPASSWORD` and `DB_URL` — not `SERVER_USER` and the rest.
`--names` lists those under `Only for the vars files`.

The file holds where the values are, not the values, so it can be committed with the project it is
for. A constant is in it as written: put a secret in the store, and `@{…}` it — never a constant.
`folio check vars` checks a file's writing without a store (in CI, say); `--names` shows where each
variable would come from. To run the command elsewhere, `folio export --vars` takes just the items
the file names — see [The items a vars file names](#the-items-a-vars-file-names).

### The environment first, then the store

```bash
# app.vars
@{=gh/token}                      # GH_TOKEN: as it is set, else the secret gh/token
GITHUB_TOKEN=@{=gh/token}         # the same, under the app's own name
REGION=@{=aws/region:-us-east-1}  # AWS_REGION, else aws/region, else us-east-1
@{=atl/*}                         # each entry under atl/: its variable when set, else the entry
```

```bash
GH_TOKEN=ghp_DEMO ATL_NAME=Joe folio exec -s --vars app.vars -- ./app
```

`./app` gets `GH_TOKEN` and `GITHUB_TOKEN` as `ghp_DEMO` and `ATL_NAME` as `Joe`, from the
environment, and `REGION` and `ATL_HOST` from the store. With nothing set, all of them come from
the store. So a variable given for one run, or set by a CI runner, wins, and the store is there
for the rest.

`@{=name}` is the variable `name` is by its path — its namespace left off, `/`, `-` and `.` as
`_`, upper case: `@{=@prod/db/pass}` looks at `DB_PASS` — even in `GITHUB_TOKEN=@{=gh/token}`. It
counts as set when it is not empty, set by an earlier line of the vars files or in the environment
Folio was started with; the entries, `--all` and `--use` typed only feed the `@{…}` side. A secret
still needs `--secrets`, even when its variable is set, and `--names` shows which one would be
used (`[$GH_TOKEN]` or `[gh/token(S)]`). Mind what your shell exports: an `export GH_TOKEN=…` left
in `~/.bashrc` wins over the store.

### Check a vars file against the store first

```bash
folio exec -s --names --vars prod-deploy.vars
```

```
LOG_LEVEL <- debug
HOST_NAME <- [$HOSTNAME]
GH_TOKEN  <- [gh/token(S)]
DB_URL    <- postgres://[prod/db/user(T)]:[prod/db/pass(S)]@db:5432/app
JIRA_HOST <- atlassian/jira/host(T)
```

Each value as it would be made, each part shown by where it would come from — `[$NAME]` from the
environment (`[$NAME (unset)]` when it would be empty), `[name(S)]` or `[name(T)]` from the
store, or the constant — never a value. A mistake, or an entry that is not there, stops it as the
real run would.

### From an export file

```bash
folio exec --from items.folio --secrets --all -- ./deploy
```

Loads the entries from `items.folio`, a file made by `folio export`, on a machine with no Folio
store at all — a booth in the cloud, say. Entries, `--secrets`, `--all`, `--use`, namespaces,
`VAR=<name>` and variable names are as from a store; the file's items are laid out as they were in
the store they were exported from (with any `export --use` taken off).

```bash
folio export --secrets server --use @app2 -o app2.folio                 # here
folio exec --from app2.folio --secrets --vars server.vars --all --use @prod -- ./deploy.sh   # there
```

The file is opened as `folio import` opens it: gpg asks for its passphrase (or it comes from
`--file-passphrase-fd`), or, when it is locked to your public key, uses your secret key from your
keyring (gpg may ask for that key's passphrase). Nothing more is asked after that: the items in
the file are locked to a key of the export's own, which has none. Each text is checked against the
export's signature; a text or secret that does not check stops everything, and the command does
not run.

Nothing is kept. The file is unpacked into a private temporary folder (`700`), with its key in a
GnuPG home of its own, never added to your keyring; once every value is read, the folder is
removed, before the command starts. The file itself is left as it is.

To give the passphrase without typing it, open it on a file descriptor. Here the shell opens the
file, removes its name at once, and hands Folio the open descriptor:

```bash
{ rm /dev/shm/pass ; folio exec --from items.folio --file-passphrase-fd 3 -a -- ./deploy ; } 3< /dev/shm/pass
```

Anyone who has both the file and its passphrase has its items: bring them to the machine by
different routes. With a file locked to your key, the passphrase never travels — for instance,
lock it to your own key, and forward your gpg-agent to the machine over SSH, so the key stays on
yours.

### Run it again: --restart

```bash
folio exec --secrets --restart db -- ./server
```

Runs `./server` with the entries under `db/`, and runs it again whenever it exits — a supervisor,
for a command that must keep running. The passphrase is asked once, at the start, when every value
is read; then Folio keeps the **values** — never the passphrase — in its own memory, for as long
as it runs, and needs nothing more to run the command again. Nothing is written anywhere.

```text
folio exec: 2026-12-12 10:00:00 started server (pid 4242)
folio exec: 2026-12-12 10:47:12 server exited with status 1 after 2832s; again in 1s
folio exec: 2026-12-12 10:47:13 started server (pid 5150)
```

- **When:** `--restart` runs it again after every exit; `--restart-on-failure` only after an exit
  status other than 0, and a 0 ends Folio, with 0.
- **How soon:** a second after it exits (`--restart-delay <seconds>` to change it); after each run
  shorter than 10 seconds, twice as long as the last wait, up to a minute — so a command that
  fails at once is not run over and over — and the first wait again after a longer run.
- **The notes** on stderr say when each run starts and ends, with the time; `-q` leaves them out.
- **Stopping it:** Ctrl-C, or a TERM or HUP sent to Folio, sends the command a TERM, waits for
  it to end, and stops; Folio exits with the command's status. The command gets a TERM, not the
  Ctrl-C's INT: a command Folio starts this way ignores INT.
- **A command that is not there** is said before the first run, with status 127, and nothing
  runs.
- **The values** are exported in each run of the command only, never in Folio itself: anything
  that can read the command's environment (anything running as you) could read them already.
  Folio holds them in memory as long as it runs, and so does the command.
- **They are read once.** A value changed in the store reaches the command only when Folio itself
  is started again. A reboot, or anything else that ends Folio, ends it all: someone has to start
  it again, and type the passphrase.

### Run it every so often: --every

```bash
folio exec --secrets --every 1h gh -- ./sync.sh
```

Runs `./sync.sh` with the entries under `gh/`, then again an hour after it ends, and so on — like
cron, with the passphrase asked once, at the start. Everything said of `--restart` above holds:
the values are read once and kept in Folio's memory, the notes, stopping it, a command that is not
there.

- `<interval>` is a number of seconds, or with `s`, `m`, `h` or `d` after it: `90`, `30m`, `1h`,
  `1d`.
- The wait starts when a run **ends**, so runs never overlap, and a run that takes 10 minutes every
  hour starts 70 minutes after the last one started.
- A run that fails is said in the notes, and the next one comes as usual, `<interval>` later.
- The first run is at once, when Folio starts.

### Run it at set times: --cron

```bash
folio exec --secrets --cron '30 2 * * *' db -- ./backup.sh        # at 02:30 every day
folio exec --cron '*/15 9-17 * * mon-fri' web -- ./check.sh        # every 15 minutes, office hours
```

Runs the command at the times a cron expression says, as a crontab line does — but with the
entries as environment variables, the passphrase asked once, at the start, and the values kept in
Folio's memory, as with `--restart` above (the notes, stopping it, a command that is not there).

The expression is five fields, **minute hour day month weekday**, quoted so the shell leaves the
`*` alone:

| Field | Values | Names |
| --- | --- | --- |
| minute | 0–59 | |
| hour | 0–23 | |
| day of the month | 1–31 | |
| month | 1–12 | `jan` … `dec` |
| day of the week | 0–7, Sunday 0 or 7 | `sun` … `sat` |

Each field is `*` (every value), a number, a range (`9-17`), a step (`*/15`; `0-30/10`; `5/10`,
from 5 to the end), or a list of them (`1,15`, `mon-fri,sun`). A range runs upwards: as `sun` is
0, Monday to Sunday is `mon-7` (or `*`), not `mon-sun`. Or the whole expression is one of
`@hourly` (`0 * * * *`), `@daily` or `@midnight` (`0 0 * * *`), `@weekly` (`0 0 * * 0`),
`@monthly` (`0 0 1 * *`), `@yearly` or `@annually` (`0 0 1 1 *`).

- **Cron's rule for the day:** when both the day of the month and the day of the week are given
  (neither starts with `*`), a day that matches either one is enough: `0 9 1 * mon` runs on the
  1st and on every Monday.
- **Local time**, as `date` gives it. On a day the clock changes (summer time), a time the
  change skips does not run, and a time it brings twice may run twice.
- **The first run** waits for the first time the expression says; Folio says so when it starts.
- **One run at a time:** a time that comes while a run is still going is skipped. A machine that
  sleeps through a time skips it too: nothing is caught up.
- An expression that is not one is refused before any value is read, saying what one looks like.
  Not taken: `@reboot`, a seconds field, and other schedulers' `L`, `W` and `#`.

### In the background: --detach

```bash
folio exec --secrets --restart --detach --log ~/server.log --pid-file ~/server.pid db -- ./server
```

Asks for the passphrase and reads every value here, at the terminal, then goes on in the
background and gives the prompt back:

```text
folio exec: runs in the background as pid 4242; its output and notes go to ~/server.log. To stop it: kill 4242
```

- **Only with a run again:** `--restart`, `--restart-on-failure`, `--every` or `--cron`.
- **`--log <file>`** is needed: the command's output (stdout and stderr) and Folio's notes go to
  its end. A new log is made private (`600`). The command's stdin is `/dev/null`.
- **`--pid-file <file>`** gets the background Folio's pid, and is removed when it ends. A pid file
  whose pid still runs is refused, before anything is read, so the same thing is not started
  twice; one left by a Folio that ended is taken over. Folio makes the file at once, with its own
  pid, so a second start while the first is still at its passphrase prompt is refused too; a start
  that stops there (cancelled, a wrong passphrase) removes it.
- **To stop it:** `kill <pid>` (a TERM), or `kill "$(cat ~/server.pid)"`: the command gets a TERM,
  then Folio ends.
- **To run it again now:** `kill -HUP <pid>` ends the run going on (a TERM to the command) and
  starts it again at once, without a wait — with `--cron`, at the next time instead. This is what
  a health check calls when the command no longer answers (see [Health checks](#health-checks)).
- **It is not ended with the terminal** it was started in: Folio goes on in a process group of
  its own, so the hang-up a closing terminal sends does not reach it. Logging out may still end
  it, where the system ends a user's processes then (systemd's `KillUserProcesses=yes`), and a
  reboot always does.
- Everything else is as without `--detach`: the values read once and kept in Folio's memory
  only, the notes, the waits. A command that is not there is said at the terminal, and nothing
  goes on in the background.

---

## `folio shell`

Starts your shell (`$SHELL`, or `/bin/sh`) with entries from the Folio store as environment
variables. It is `folio exec <entry>... -- "$SHELL"`, plus a line saying what was loaded.

```
folio shell [-s|--secrets] [-a|--all] [-n|--names|--debug|--confirm] [--plain] [--tag <tag>]... [--use <@namespace>]... [--vars <file>]... [--store-passphrase-fd <n>] [--from <export> [--file-passphrase-fd <n>] [--key-passphrase-fd <n>]] <entry>...
```

| Option | Meaning |
| --- | --- |
| `-s`, `--secrets` | Also load secrets. |
| `-a`, `--all` | Load every entry outside the namespaces, where it is typed, as in `folio exec`. |
| `-n`, `--names` | Only show which variable would get which entry, as in `folio exec`; no shell starts. |
| `--debug` | Show the same on stderr, then start the shell. |
| `--confirm` | Show the same on stderr, and start the shell only when you say yes, as in `folio exec`. |
| `--plain` | With `--names`, `--debug` or `--confirm`: mark secrets (S) and texts (T), with no colour, even on a screen. |
| `--tag <tag>` | Load every entry outside the namespaces that carries the tag, as in [`folio exec`](#every-entry-with-a-tag); can be given more than once. |
| `--use <@namespace>` | Take every entry under `<@namespace>`, named without it, as in `folio exec`; can be given more than once. Experimental: it may change. |
| `--vars <file>` | Set the variables a vars file says, as in `folio exec`; can be given more than once. |
| `--from <export>` | Take the entries from a file made by `folio export`, as in `folio exec`: a path ending in `.folio`, or a name in `FOLIO_FILE_DIR`. |
| `--file-passphrase-fd <n>` | With `--from`: the file's passphrase, from file descriptor `<n>`, as in `folio exec`. |
| `--key-passphrase-fd <n>` | With `--from`: the passphrase of the export's own key, from file descriptor `<n>`, as in `folio exec`. |
| `--store-passphrase-fd <n>` | Without `--from`: the store key's passphrase, as in `folio exec`. |
| `-h`, `--help` | Show the options and stop. Works without a store. |

Entries, `--use`, vars files, variable names, values and errors are as in `folio exec`. Before the shell starts, Folio
prints the loaded variable names, never their values, to stderr. It sets `FOLIO_SHELL=1`, so your
own prompt can show it; Folio does not change the prompt. `exit` leaves the shell. It needs a
ready store (`folio init`), unless the entries come from a file with `--from`.

### Open a shell

```bash
folio shell --secrets gh @nawa
```

```
folio shell: loaded GH_TOKEN, GH_USER (texts: 1, secrets: 1). Type 'exit' to leave.
```

### From a vars file

```bash
folio shell -s --vars work.vars
```

A shell with the variables `work.vars` sets — see [From a vars file](#from-a-vars-file). The line
it prints counts them as `from vars files`.

---

## `folio check vars`

Checks vars files — the ones `folio exec --vars` and `folio shell --vars` read — for mistakes in
how they are written: every line a `VAR=<value>` or an `@{…}` of its own, every `${…}` and `@{…}`
whole, nothing that would run. Needs no store and reads nothing from one, so it fits in CI or an
editor's save hook. Whether the entries are there, and where each variable would come from, is
what [`folio exec --names --vars`](#check-a-vars-file-against-the-store-first) shows.

```
folio check vars <file>...
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. |

### A good file

```bash
folio check vars prod-deploy.vars
```

```
prod-deploy.vars: fine (5 line(s) to load).
```

### Every mistake, with its line

```bash
folio check vars bad.vars
```

```
folio: check vars: bad.vars:2: not VAR=<value>, nor @{<entry>}: 'BAD LINE'.
folio: check vars: bad.vars:3: a $ starts ${NAME} or ${NAME:-<fallback>}; write \$ for a $ itself.
folio: check vars: bad.vars:5: ${HOME is not closed with }.
```

Every mistake in every file is shown, not only the first; it fails when there is any.

## `folio vars ls`

Lists the items vars files name: every `@{name}`, wherever it is — in a fallback and in an
`@{=…}` too — one name a line, each once, in the order the files name them. An `@{folder/*}` is
listed as `folder/*`. `${…}` and constants are not items, and are not listed. Needs no store and
reads nothing from one; a mistake in a file stops it, as in [`folio check vars`](#folio-check-vars).

```
folio vars ls <file>...
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. |

### List them

```bash
# app.vars
LOG_LEVEL=info
DB_HOST=${DB_HOST:-localhost}
DB_URL=postgres://@{db/user}:@{db/password}@${DB_HOST}/app
DB_USER=@{db/user}
@{=api/token}
GH_TOKEN=@{gh/token:-@{gh/old-token}}
@{atlassian/*}
```

```bash
folio vars ls app.vars
```

```
db/user
db/password
api/token
gh/token
gh/old-token
atlassian/*
```

Whether each is in the store is what [`folio vars populate`](#folio-vars-populate) asks about, and
[`folio exec --names --vars`](#check-a-vars-file-against-the-store-first) shows.

## `folio vars populate`

Adds to the store the items vars files name that it does not have yet. For each, in turn, it asks
what it is — **A text**, **A secret**, or **Skip it** — then its value, as
[`folio insert text`](#folio-insert-text) and [`folio insert secret`](#folio-insert-secret) ask for
it (a secret twice, never shown). So a new machine, or a new member of the team, gets what a vars
file needs from the file itself, with nothing to copy and nothing written in plain text.

```
folio vars populate <file>...
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. |

- Items already in the store are left as they are, and not asked about.
- An optional item — one with a fallback, a fallback itself, or an `@{=…}` — is asked about too,
  and said to be optional; skip it when the fallback or the environment will do.
- An `@{folder/*}` is not asked about: the names under it are not in the file. It is listed at
  the end.
- Stopped part way (Ctrl+C, or a secret typed differently the second time), what was added stays;
  run it again to go on with the rest.

### Add what is missing

With the `app.vars` [above](#list-them) and a store that has `db/user`
already:

```bash
folio vars populate app.vars
```

It asks about `db/password`, `api/token`, `gh/token` and `gh/old-token` in turn — the last three
as optional — then ends with what it did:

```
✓ Added: 2 (texts: 1, secrets: 1)
✓ Already in the store: 1
✓ Skipped: 2
Not asked about (a folder: the names under it are not in the file): atlassian/*
```

Run it again and only what was skipped is asked about.

## `folio completion`

Prints the script that makes **Tab** complete `folio`'s commands, their options, and the names of
texts and secrets, in bash or zsh. Names only: completing never reads, decrypts or checks an entry,
so it is quick and never asks for a passphrase.

```
folio completion bash|zsh
```

| Option | Meaning |
| --- | --- |
| `-h`, `--help` | Show the options and stop. |

What Tab offers:

- the commands, and after an action the kinds it is for (`show` → `text`, `secret`; zsh shows what
  each does);
- a command's options, from its help — so only the ones it takes;
- text names after `… text`, secret names after `… secret`, both after `export`, `exec` and
  `shell` (also after `VAR=`), folders only after `ls`. A level at a time: `web/` first, then what
  is in it; a folder that is the only choice opens at once;
- file names where a file goes (`restore`, `import`, `backup`, `--from`, `-o`, `--to`) — for an
  export (`import`, `--from`, `export -o`), also the names in `FOLIO_FILE_DIR` — and after
  `exec … --` the command to run;
- topics after `folio help`.

The script runs `folio` by the name typed (`folio`, `./folio`, …), so it follows
`FOLIO_STORE_DIR` and always matches the version you have.

### bash

```bash
# in ~/.bashrc
eval "$(folio completion bash)"
```

```
$ folio show s<Tab>             → folio show secret
$ folio show secret web/<Tab>
web/github   web/gitlab   web/deep/
```

Works with the bash macOS ships (3.2), without the `bash-completion` package.

### zsh

```zsh
# in ~/.zshrc
eval "$(folio completion zsh)"
```

Uses zsh's own completion system (it runs `compinit` if your `.zshrc` has not, skipping completion files zsh does not trust
rather than stopping to ask), with a description
beside each choice:

```
$ folio secret <Tab>
cp        -- Copy a secret
edit      -- Edit a secret in $EDITOR
…
```

### Installed by Homebrew

`brew install nawaman/tap/folio` puts the scripts where bash and zsh look for completion, so no
`eval` line is needed when your shell looks there:

- zsh: `$(brew --prefix)/share/zsh/site-functions` on `fpath` before `compinit` runs — most
  setups have it (Homebrew's own shell setup on macOS, oh-my-zsh); if not, add
  `fpath=("$(brew --prefix)/share/zsh/site-functions" $fpath)` before it in `~/.zshrc`;
- bash: the `bash-completion@2` package, loaded from `~/.bashrc`.

Otherwise, the `eval` line above works with Homebrew's `folio` too. The zsh script is the same
either way: as a file, it starts with `#compdef folio`.

### No shell named

```bash
folio completion
```

Says which line to add to `~/.bashrc` or `~/.zshrc`, and fails, so `eval "$(folio completion)"`
loads nothing by mistake.

---

## `folio backup`

Saves the whole Folio store and its GPG key into one file, to get it all back with
`folio restore` — on this machine or a new one.

```
folio backup [--history] [--encrypt [--file-passphrase-stdin|--file-passphrase-fd <n>]] [--store-passphrase-fd <n>] [<file>|<folder>]
```

| Option | Meaning |
| --- | --- |
| `--history` | Keep the store's git history too. Without it, a restore starts a new one. |
| `--encrypt` | Encrypt the backup with a passphrase of its own (`gpg --symmetric`); the file ends in `--folio.gpg` instead of `--folio.tar.gz`. |
| `--file-passphrase-stdin` | Read that passphrase from the first line of stdin instead of gpg's prompt. Needs `--encrypt`. An empty passphrase is refused. |
| `--file-passphrase-fd <n>` | The same, from the first line of file descriptor `<n>`. Needs `--encrypt`. |
| `--store-passphrase-fd <n>` | The store key's passphrase (to copy the key into the backup), from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `-h`, `--help` | Show the options and stop. |

The file is `<file>` (the suffix added when missing), or `backup-<date>-<time>--folio.tar.gz` in
`<folder>` — default the current folder. An existing file is never replaced. The file is readable
by you only.

What is in it:

- `folio-backup.txt` — when it was made, the store's folder name, and the key's fingerprint.
- `key.asc` — the store's secret key, exported with `gpg --export-secret-keys`. gpg asks for the
  key's passphrase to export it, and the key stays protected by that passphrase in the file.
- The store's folder: the secrets (encrypted), the texts and their signatures (plain) — and with
  `--history`, its `.git`.

Without `--encrypt`, anyone with the file can read the texts and the names of the secrets; the
secrets themselves need the key and its passphrase. Keep the file somewhere safe and offline.

### Back up into the current folder

```bash
folio backup
```

Writes `backup-20261006-120000--folio.tar.gz` (the date and time now) here.

### Restore on a new machine

```bash
folio backup /media/usb
# ... on the new machine:
folio restore /media/usb/backup-20261006-120000--folio.tar.gz
```

The store comes back with a new git history, its texts still verify and its secrets decrypt.

### With the git history

```bash
folio backup --history
```

The restored store has the same history as this one.

### Encrypted

```bash
folio backup --encrypt
```

gpg asks for a passphrase for the backup (twice), and writes `backup-…--folio.gpg`. A restore asks
for it again. With `--file-passphrase-stdin`, the first line of stdin is the passphrase — feed it from
a file or another secret tool, not with `echo`.

---

## `folio restore`

Brings back a Folio store from a file made by `folio backup`.

```
folio restore [--file-passphrase-stdin|--file-passphrase-fd <n>] [--allow-unsafe-folder] <file>
```

| Option | Meaning |
| --- | --- |
| `--file-passphrase-stdin` | Read the passphrase of an encrypted backup (`--folio.gpg`) from the first line of stdin instead of gpg's prompt. |
| `--file-passphrase-fd <n>` | The same, from the first line of file descriptor `<n>`. |
| `--allow-unsafe-folder` | Use an existing empty folder that is someone else's or open to other users without asking. The warning still shows. |
| `-h`, `--help` | Show the options and stop. |

It imports the backup's key into your keyring and trusts it as your own (so `pass` can encrypt to
it), then puts the store at `$FOLIO_STORE_DIR` (default `~/.folio`). A key already in your keyring
is fine. A backup without its git history gets a new one: one commit of everything restored.

An empty folder at `$FOLIO_STORE_DIR` is fine: the store is moved inside it (it may be a mount
point, such as an encrypted volume or a bind mount), its mode and owner left as they are. A folder
made by the restore is private (`700`) — see *The store folder is private* under
`folio init`.

It refuses when the folder has anything in it, and changes nothing: move that folder away first, or
restore elsewhere with `FOLIO_STORE_DIR=<other-folder> folio restore <file>`.
A file whose name ends in neither `--folio.tar.gz` nor `--folio.gpg`, or that is not a Folio backup,
is refused too. Nothing is left behind when it fails.

Examples: see `folio backup` above.

---

## `folio export`

Copies some items into one file, to bring them into another store with `folio import` — on
a server, in a booth, or on another machine. Your store's key never leaves this machine.

```
folio export [-s|--secrets] [--to <key>|--file-passphrase-stdin|--file-passphrase-fd <n>] [--key-type <pqc|classical>] [--key-passphrase-fd <n>] [--store-passphrase-fd <n>] [--tag <tag>]... [--use <@namespace>]... [--vars <file>]... [-o|--output <export>] [<name>...]
```

| Option | Meaning |
| --- | --- |
| `-s`, `--secrets` | Take the secrets in a folder, or under a `--use`, too. A secret named on its own always goes; one a vars file names needs it. |
| `--to <key>` | Lock the file to this public key — a key file (`.asc`) or a key in your keyring (fingerprint, key id or email) — instead of a passphrase. Only its secret key can open the file. A key file is never added to your keyring. |
| `--file-passphrase-stdin` | Read the file's passphrase from the first line of stdin instead of gpg's prompt. Not with `--to`. Needs a `<name>`, `--tag`, `--use` or `--vars`. An empty passphrase is refused. |
| `--file-passphrase-fd <n>` | Read the file's passphrase from the first line of file descriptor `<n>`. Not with `--to`. stdin stays free, so the items can still be picked. An empty passphrase is refused. |
| `--key-type <pqc\|classical>` | The export's own key: `classical` (one RSA-3072 key that signs and encrypts; any gpg opens the file) or `pqc` (post-quantum, ML-KEM-768 + ECC; opening the file needs gpg 2.5.21 or later, there too). Not given: classical, and asked when this gpg can make a post-quantum key and something else is asked too. |
| `--key-passphrase-fd <n>` | Set a passphrase on the export's own key, from the first line of file descriptor `<n>`, instead of asking and gpg's prompt. Opening the file then needs it too. |
| `--store-passphrase-fd <n>` | The store key's passphrase (to read the secrets), from the first line of file descriptor `<n>`, instead of gpg's prompt. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `--tag <tag>` | Take every item that carries the tag ([`folio tag add`](#folio-tag-add)), wherever it is in the store; a `#` in front is dropped. Its secrets go with `--secrets`. It adds to what the `<name>`s take. Can be given more than once: the items that carry any of them. See [Every item with a tag](#every-item-with-a-tag). |
| `--use <@namespace>` | Take every item under `<@namespace>` (e.g. `@app2`, or `@app2/@prod`), named without it. Can be given more than once. See [One environment, with --use](#one-environment-with---use). Experimental: it may change. |
| `--vars <file>` | Take the items a [vars file](#from-a-vars-file) names. Can be given more than once. See [The items a vars file names](#the-items-a-vars-file-names). |
| `-o`, `--output <export>` | Where to write the file: a path ending in `.folio`, or a name in `FOLIO_FILE_DIR` (see [An export's path, or its name](#an-exports-path-or-its-name)). With no `-o`, Folio asks. |
| `-h`, `--help` | Show the options and stop. |

A `<name>` is a text or a secret, or a folder: every text under it, and its secrets with
`--secrets`. With `--use`, the items under a namespace are taken, named without it, as
[`folio exec --use`](#peel-a-namespace-with---use) does. With `--vars`, the items a vars file names
are taken too. With no `<name>`, `--tag`, `--use` or `--vars`, Folio lists every item, numbered, and asks
which ones (`1 3 5-7`, or `all`). With `--tag`, every item that carries the tag is taken too, and
nothing is asked.

When this gpg can make a post-quantum key (2.5.21 or later), Folio asks which kind the export's
own key is: **classical** by default (Enter), as the file may be opened where gpg cannot use a
post-quantum key yet, or **post-quantum** — then Folio reminds you that gpg must be 2.5.21 or
later wherever the file is opened, and the summary says so. A run where nothing else is asked does
not ask this either: it is classical unless `--key-type pqc`.

Then Folio asks whether to set a passphrase on the export's own key too (`[y/N]`: no by
default; never asked with `--file-passphrase-stdin`, and `--key-passphrase-fd` sets one without
asking). The lock on the file already protects that key; with a passphrase on it as well, a folder
unpacked from the file and left behind opens nothing, and whoever opens the file needs both.

With neither `--to` nor a passphrase option, Folio then asks how to lock the file: with a
passphrase (gpg asks for it, after Folio says so and waits for Enter), or with a public key —
picked from the usable keys in your keyring, or given as a key file.

So a run that asks everything asks, in order: the items, the file, the key's kind (when gpg can make
a post-quantum key), the key's passphrase (yes or no), and the lock. Then gpg asks, in order: your
store key's passphrase, to read the secrets (when it is not kept); the export key's passphrase, if
you said yes; and the file's passphrase, for a file locked with one. Before each passphrase gpg
asks for, Folio shows the file and its two locks, and marks the one asked next:

```
┌─ store-20261107.folio ─────────────────────────────────┐
│ Lock 1  the file's passphrase                          │
│ ┌─ inside ───────────────────────────────────────────┐ │
│ │ Lock 2  the passphrase of the export's own key     │ │  ◀ gpg asks for this one now
│ │ key.asc the export's own key: it opens the secrets │ │
│ │ texts   signed with that key                       │ │
│ └────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────┘
```

For the export key's passphrase, gpg asks you to choose it (and type it again), then once more to
pack the key into the file — gpg asks there whatever it keeps. A post-quantum key gets its
passphrase when it is made, before the store key's passphrase is asked, and gpg also asks for it
once to sign the texts.

The file is `<export>` — a path ending in `.folio`, or a name in `FOLIO_FILE_DIR`, as
[below](#an-exports-path-or-its-name) — never inside the store. With no `-o`, Folio asks,
offering `store-<date>` in `FOLIO_FILE_DIR` when it is set, else `./store-<date>.folio` (Tab
completes names). An existing file is never replaced. The file is readable by you only.

How it works:

- A **new key** is made for this export only, in a keyring of its own that is removed afterwards.
  Each secret is decrypted with your store's key and encrypted to the new key through a pipe —
  the value never touches the disk. gpg may ask for your store key's passphrase. Each text is
  checked and signed again with the new key.
- The file holds `folio-export.txt` (when it was made, the new key's fingerprint), `key.asc` (the
  new key — classical unless you pick post-quantum, with no passphrase of its own unless you set
  one) and `store/` — a `pass` store of
  the chosen items.
- The whole file is **always locked**: with a passphrase, or with `--to`, to the public key of
  where it is going. Whoever opens the file can read every item in it, so it is never written
  unlocked.

### An export's path, or its name

Every command that takes an export file — `export -o`, `import`, and `--from` of `exec`, `shell`,
`show` and `ls` — takes it the same way:

| Given | The file |
| --- | --- |
| a path ending in `.folio` (`test.folio`, `./x.folio`, `/media/usb/prod.folio`) | that path, as written |
| anything else (`test`, `app2/prod`) | `$FOLIO_FILE_DIR/test.folio`, `$FOLIO_FILE_DIR/app2/prod.folio` |

So keep your exports in one folder, set `FOLIO_FILE_DIR` to it, and name them:

```bash
export FOLIO_FILE_DIR=~/.local/folio
folio export --secrets server --use @app2/@prod -o app2-prod     # ~/.local/folio/app2-prod.folio
folio ls --from app2-prod                                         # what is in it
folio exec --from app2-prod --secrets --all -- ./deploy.sh
```

A name with no `FOLIO_FILE_DIR` set is refused, and says to give the path or set it; so is a
`FOLIO_FILE_DIR` that is not a folder (it is never made), and a name that is a path with no
`.folio` (`/media/usb`, `./x`, `out/`). A folder under it (`app2/`) is not made either. Tab
completes the names in `FOLIO_FILE_DIR` beside the files.

### Export with a passphrase

```bash
folio export web
```

Takes the texts under `web/` (its secrets need `--secrets`). Folio asks where to write the file
(Enter takes `store-20261006.folio` here) and how to lock it; pick the passphrase, and
gpg asks for one for the file (twice).

### Lock it to the server's public key

```bash
# on the server:
gpg --armor --export server@example.com > server.asc
# here:
folio export --secrets --to server.asc web
```

Only the server's secret key can open the file, so it can travel through places you do not trust
(a provider, a chat, a shared drive).

### The items a vars file names

```bash
folio export -s --vars prod-deploy.vars -o deploy.folio
# there, with the same vars file — no store needed:
folio exec -s --from deploy.folio --vars prod-deploy.vars -- ./deploy
```

Takes every item the [vars file](#from-a-vars-file) names — each `@{name}` and `@{folder/*}`,
wherever it is — and nothing else; `${…}` and constants are not items, and stay in the file. An
`@{…}` in a fallback is taken too when it is there (whether it is needed depends on the
environment where the command runs), and left out with a note when it is not:

```
folio export: prod-deploy.vars:4: 'gh/token' is not a text or secret in the store; left out (it has a fallback or is one).
```

A `${NAME}` is not an item either. When the file is fed by entries or `--use` at run time (see
[Feeding a command](#feeding-a-command-contract-store-and-namespaces)), give them here too, and
the file holds what feeds it:

```bash
folio export -s --vars server.vars server --use @app2/@prod -o app2-prod.folio
folio exec -s --from app2-prod.folio --vars server.vars --all -- ./deploy.sh
```

### Every item with a tag

`--tag <tag>` takes every item that carries the tag, wherever it is in the store — inside a
namespace too, under its full name — and Folio does not ask which ones. Secrets go only with
`--secrets`, as in a folder:

```bash
folio export --tag work -o work.folio
```

```
✓ Tags: work
folio export: left out 1 secret(s) with tag work; add --secrets to take them.
✓ Items: 3 (texts: 3, secrets: 0)
    (T)@prod/server/user
    (T)gh/user
    (T)web/home
```

It adds to what the `<name>`s take, and does not narrow them. Given more than once, the items
that carry any of the tags go:

```bash
folio export --tag public -o gh.folio gh               # all of gh, and every item tagged public
folio export --tag work --tag public -o both.folio     # every item tagged work or public
```

The tags go into the file with the items, as always. When no item carries a tag, nothing is
written:

```
folio: export: there are no items with tag nope.
```

### One environment, with --use

> **Experimental:** `--use` may change in a later version.

```
server/port                       (T)  22
@app2/@prod/server/{db, user}     (T)
@app2/@prod/server/password       (S)
@app2/@staging/server/{db, user}  (T)
@app2/@staging/server/port        (T)  2222
@app2/@staging/server/password    (S)
```

```bash
folio export --secrets server --use @app2/@staging -o app2-staging.folio
```

Takes `server/port`, then every item under `@app2/@staging`, laid over it with `@app2/@staging/`
taken off the front of the path: the file holds `server/{port, db, user, password}` — the port
being staging's `2222`, as `--use` came last — and nothing of `@app2/@prod`. Typed the other way
round, `--use @app2/@staging server`, the shared `server/port` would win.

`--use @app2` alone takes both environments, as `@prod/…` and `@staging/…`: whoever opens that
file has both, and picks one with `folio exec --from … --use @prod`. A file for each environment
gives each only its own.

One with no fallback that is not there stops the export, as it would stop `folio exec`. Any secret
in the file needs `--secrets`, as in `folio exec`. `<name>`s can be given too; each item goes
once. The closing box shows the `folio exec --from` line — with `--all` when `<name>`s or `--use` were
given, so what they brought feeds the `${NAME}`s there too.

---

## `folio import`

Brings items from a file made by `folio export` into the Folio store.

```
folio import [-a|--all] [--overwrite|--skip-existing] [--key <id>] [--file-passphrase-stdin|--file-passphrase-fd <n>] [--key-passphrase-fd <n>] [--store-passphrase-fd <n>] [--allow-unsafe-folder] [<export> [<name>...]]
```

| Option | Meaning |
| --- | --- |
| `-a`, `--all` | Take every item in the export. |
| `--overwrite` | Replace the items already in the store. |
| `--skip-existing` | Keep the items already in the store; take only the new ones. |
| `--key <id>` | With no store yet: make it with this key, as `folio init --key`. |
| `--file-passphrase-stdin` | Read the file's passphrase (or your key's, for a file locked to it) from the first line of stdin. Needs `<file>`, and `--all` or a `<name>`; with no store yet, `--key` too. |
| `--file-passphrase-fd <n>` | The same, from the first line of file descriptor `<n>`. stdin stays free, so anything not given is still asked for. |
| `--key-passphrase-fd <n>` | The passphrase of the export's own key, if one was set on it when it was exported, from the first line of file descriptor `<n>`, instead of gpg's prompt. |
| `--store-passphrase-fd <n>` | The store key's passphrase (to sign the texts), from the first line of file descriptor `<n>`, instead of gpg's prompt. With no store yet and a new key made for it, that new key's passphrase. See [Passphrases without a prompt](#passphrases-without-a-prompt). |
| `--allow-unsafe-folder` | Import into a store folder that is someone else's or open to other users without asking. The warning still shows. |
| `-h`, `--help` | Show the options and stop. |

`<export>` is the file's path, ending in `.folio`, or its name in `FOLIO_FILE_DIR` (see
[An export's path, or its name](#an-exports-path-or-its-name)). With no `<export>`, Folio asks
for it, the same way (Tab completes names). A `<name>` is an item in the export,
or a folder: every item under it. With neither `<name>` nor `--all`, Folio lists the export's
items and asks which ones. Before gpg asks for the passphrase of a file locked with one, Folio
says so, shows the file and its locks (as [`folio export`](#folio-export) does), and waits for
Enter. If a passphrase was set on the export's own key, gpg asks for that too, once, after the file
is opened, again after the picture of the locks (or give it with `--key-passphrase-fd`; with no terminal to
ask on, it is needed). An export whose own key is post-quantum needs gpg 2.5.21 or later here; an
older one is refused before anything is made, with how to update it.

Every text is checked against the export's signature first; one that does not verify stops the
import before anything is written. Then each secret is encrypted to the store's key (by
`pass insert`) and each text is signed with it (gpg may ask for its passphrase); every item is
one commit in the store's history, as when you add it by hand. The export's key is used in a
keyring of its own and never added to yours.

With no store yet, one is made first, as `folio init` does: its key — `--key`, or picked,
or a new one from your name and email — is asked for before anything is made. An item already in
the store is overwritten or skipped as `--overwrite` or
`--skip-existing` says; with neither, Folio lists them and asks.

### Into a new store

```bash
folio import --all --key server@example.com store-20261006.folio
```

Makes the store with the server's key, then imports every item.

### Merge into a store, keeping what is there

```bash
folio import --skip-existing store-20261006.folio aws/key web/user
```

Takes `aws/key` and `web/user`; one already in the store stays as it is.

---

## Passphrase prompts in a window (GUI)

Folio never asks for a passphrase itself: gpg does, through its agent's *pinentry* program. By
default that is often a prompt in the terminal. To get a window instead, install a GUI pinentry,
name it in `~/.gnupg/gpg-agent.conf`, and restart the agent. This is gpg's own setting, so it
applies to `pass` and every other gpg tool on the machine too.

### Linux

Pick the one that matches your desktop:

| Desktop | Program | Debian / Ubuntu | Fedora | Arch |
| --- | --- | --- | --- | --- |
| GNOME and other GTK desktops | `pinentry-gnome3` | `sudo apt install pinentry-gnome3` | `sudo dnf install pinentry-gnome3` | `sudo pacman -S pinentry gcr` |
| KDE Plasma | `pinentry-qt` | `sudo apt install pinentry-qt` | `sudo dnf install pinentry-qt` | `sudo pacman -S pinentry` |

Then add the line to `~/.gnupg/gpg-agent.conf` (create the file if it is not there) and restart
the agent:

```bash
echo "pinentry-program $(command -v pinentry-gnome3)" >> ~/.gnupg/gpg-agent.conf
gpgconf --kill gpg-agent
```

The path must be absolute — the file does not expand `~` or `$HOME`. On Debian and Ubuntu,
`sudo update-alternatives --config pinentry` picks the default program for every user instead.

### macOS

```bash
brew install pinentry-mac
echo "pinentry-program $(brew --prefix)/bin/pinentry-mac" >> ~/.gnupg/gpg-agent.conf
gpgconf --kill gpg-agent
```

With [GPG Suite](https://gpgtools.org) installed instead of Homebrew's gpg, the window is already
set up. `pinentry-mac` offers *Save in Keychain*: ticked, the passphrase is kept in the macOS
Keychain and gpg does not ask again; leave it unticked to be asked each time.

### Check it

```bash
gpgconf --kill gpg-agent
echo test | gpg --clearsign > /dev/null
```

The window should open and ask for your key's passphrase. Then any Folio command that needs it
(`folio show secret`, `folio insert text`, `folio export`, …) asks the same way.

### Good to know

- The `--store-passphrase-…` and `--file-passphrase-…` options never open a window: the
  passphrase comes from stdin or the file descriptor instead (see
  [Passphrases without a prompt](#passphrases-without-a-prompt)).
- With no display — over SSH, in a container or a booth — keep a terminal pinentry
  (`pinentry-curses` or `pinentry-tty`). The GUI ones usually fall back to the terminal when
  there is no display.
- A terminal pinentry asks on the terminal in `GPG_TTY`. When it is not set, Folio sets it to
  the terminal it runs in, so gpg can still ask when stdin is a pipe or a file
  (`echo x | folio insert text x`, `--file-passphrase-stdin`). A `GPG_TTY` you set is kept, and
  the command `exec` and `shell` run gets the one you had, if any.
- If the window opens on the wrong screen, or never opens and gpg waits, the agent was started
  from another session: run `gpg-connect-agent updatestartuptty /bye` in the current one.
- How long the agent remembers a passphrase is `default-cache-ttl` and `max-cache-ttl` (seconds)
  in the same file. To have it forget the store key's as soon as a command is done, see
  [Leave no passphrase behind](#leave-no-passphrase-behind).

---

## Passphrases without a prompt

Folio deals with three kinds of passphrase, and each has its own options:

| Option | Gives | Taken by |
| --- | --- | --- |
| `--store-passphrase-fd <n>` | The store key's passphrase: to read secrets, sign texts, and copy the key into a backup. | `init` (a new key), `backup`, `export`, `import`, `exec`, `shell`, `insert text`, `edit text`, `generate text`, `show secret`, `grep secret`, `edit secret`, `generate secret` |
| `--store-passphrase-stdin` | The same, from stdin. | `init` only |
| `--file-passphrase-fd <n>` | A file's own passphrase: an encrypted backup, or an export. | `backup --encrypt`, `restore`, `export`, `import`, `exec --from`, `shell --from` |
| `--file-passphrase-stdin` | The same, from stdin. | `backup --encrypt`, `restore`, `export`, `import` |
| `--key-passphrase-fd <n>` | The passphrase of an export's own key: to set one at `folio export`, and to open the file. | `export`, `import`, `exec --from`, `shell --from` |

Each reads the **first line** of file descriptor `<n>` (or stdin) and refuses an empty one. The
shell opens the file on `<n>`; the option takes the number, not a path:

```bash
folio show secret --store-passphrase-fd 3 web/github 3< ~/.store-pass
folio export --secrets --store-passphrase-fd 3 --file-passphrase-fd 4 web 3< ~/.store-pass 4< ~/.export-pass
```

- Folio closes the fd once it is read, so a command that `folio exec` runs never gets it.
- With `--store-passphrase-fd`, Folio first hands the passphrase to gpg-agent (gpg's loopback
  mode), then works as usual. A wrong passphrase stops it there, before anything changes. The agent
  then remembers the passphrase for its cache time, as when you type it — so a `folio` command
  just after may not need it at all.
- A passphrase in a file is only as safe as the file: make it under `umask 077`, or keep it in
  `/dev/shm` and remove it once opened (as in [From an export file](#from-an-export-file)).
- These were `--passphrase-stdin` and `--passphrase-fd` before 0.7.0. The old names stop and say
  the new one.

---

## Never asked, on a machine you trust

On your own machine, you may not want to type the store key's passphrase at all. Put it in a file
only you can read, and name the file in your shell's profile:

```bash
mkdir -p ~/.config/folio
(umask 077; printf '%s\n' 'the store key passphrase' > ~/.config/folio/store-pass)
export FOLIO_STORE_PASSPHRASE_FILE=~/.config/folio/store-pass
```

Then every command that takes `--store-passphrase-fd` reads the passphrase from the file's first
line instead, and nothing is asked: `show secret`, `insert text`, `exec --secrets`, `backup`, …
`init` makes a new key with it.

- `--store-passphrase-fd` given on a command wins over the file.
- The file must be yours, and no one else may read or write it (`chmod 600`): otherwise Folio
  stops and says so, as ssh does with a key. An empty first line is refused too.
- A wrong passphrase stops the command before anything changes, as with `--store-passphrase-fd`.
- The command `exec` and `shell` run does not get `FOLIO_STORE_PASSPHRASE_FILE`.
- The key itself keeps its passphrase: a backup of the store, which copies the key, is still
  locked by it. Keep the file out of your backups.
- **Anyone who can read that file — or run commands as you — can open the store.** Use it only
  where you would leave the store unlocked. On a desktop, a pinentry that keeps the passphrase in
  the login keychain (see [Passphrase prompts in a window](#passphrase-prompts-in-a-window-gui))
  or a long `default-cache-ttl` asks less often while keeping it out of a file.
- With [`--fresh-passphrase`](#leave-no-passphrase-behind) too, the passphrase still comes from
  the file, and gpg-agent forgets it when the command is done.

---

## Leave no passphrase behind

gpg-agent remembers a passphrase for its cache time, so the next `folio`, `pass` or `gpg` needs
none. On a machine you trust less — a shared server, a booth in the cloud — `--fresh-passphrase`
has it forget the store key's passphrase when the command starts and again when it ends. It goes
with every command, anywhere before a `--`:

```bash
folio show secret --fresh-passphrase web/github
folio exec --fresh-passphrase --secrets gh/token -- gh release list
```

Or for every command, from your shell's profile:

```bash
export FOLIO_FRESH_PASSPHRASE=1     # 0, or unset, to turn it off
```

- **At the start**, so the store key's passphrase is asked (or taken from
  `--store-passphrase-fd`), even when the agent had it.
- **During the command**, the agent keeps it as usual, so it is asked once.
- **At the end**, also when the command fails. `exec` and `shell` do it before the command or the
  shell starts, every value read by then: they hold the values, not the passphrase. A key the
  agent did not have at the start and has at the end is forgotten too — the key a `--from` file
  is locked to.
- The passphrase that locks an encrypted backup or an export is not kept at all
  (gpg's `--no-symkey-cache`), whether typed or given with `--file-passphrase-…`.
- **Other keys stay as they were**: your git signing key, or one gpg-agent holds for SSH. But
  gpg-agent tries the passphrases it has on a key it has none for: **if another key it remembers
  has the same passphrase as the store key, the store key still opens without asking.** Give the
  store key a passphrase of its own, or run `gpgconf --reload gpg-agent` to have it forget them
  all.
- It needs `gpg-connect-agent`, which comes with gpg. A command killed outright (`kill -9`) cannot
  make the agent forget.

---

## Running unattended

A job that runs while nobody is there — a server kept running, a sync every hour, a backup at
night — needs its items when there is no one to type the store key's passphrase. Folio never
keeps the passphrase. It keeps the **values** instead: `folio exec` with
[`--restart`](#run-it-again---restart), [`--every`](#run-it-every-so-often---every) or
[`--cron`](#run-it-at-set-times---cron) asks for the passphrase once, reads every value, and then
runs the command again and again, holding those values (and only those) in its memory, for as
long as it runs. [`--detach`](#in-the-background---detach) lets it go on in the background.

| The job | Run it with |
| --- | --- |
| A server that must keep running | `folio exec --restart --detach --log <file> … -- ./server` |
| Something every so often | `folio exec --every 1h --detach --log <file> … -- ./sync.sh` |
| Something at set times | `folio exec --cron '30 2 * * *' --detach --log <file> … -- ./backup.sh` |
| A job started at boot, with no one there at all | an export locked to the machine's own key — [below](#started-at-boot-with-no-one-there) |

A vars file keeps what the job gets to what it needs — every run gets every value Folio was
started with:

```bash
folio exec --secrets --vars server.vars --restart --fresh-passphrase \
      --detach --log ~/server.log --pid-file ~/server.pid -- ./server
```

[`--fresh-passphrase`](#leave-no-passphrase-behind) has gpg-agent forget the store key's passphrase
as soon as the values are read, so nothing on the machine holds it while the job runs.

### What ends it

Folio holds the values only while it runs. Whatever ends it — a reboot, an out-of-memory kill,
`kill <pid>` — ends the job too, and someone has to start it again and type the passphrase. Also:

- **Logging out**, on a Linux system set to end a user's processes then (systemd-logind's
  `KillUserProcesses=yes`; most distributions leave it off). `loginctl enable-linger` keeps them.
- **The terminal's end** does not end a `--detach`ed Folio. Without `--detach`, Folio ends with
  its terminal: run it in `tmux` or `screen` to keep it.
- **A changed value** in the store does not reach the job until Folio is started again — a rotated
  one neither, **a leaked one included**: the job goes on with the old value for as long as it
  runs. A `kill -HUP` does not help, as it runs the command again with the same values. After you
  rotate a value, stop the job (`kill <pid>`) and start it again; with `--from`, export the file
  again first.

### Health checks

Folio does not check that a server still answers — only that it still runs. A check stays outside
Folio, and needs neither the passphrase nor any value: it only has to end the run, and Folio
starts it again, with the values it holds.

**From the outside**, with `--detach` and `--pid-file`: `kill -HUP` makes Folio end the run going
on and start it again at once. A plain crontab line will do, as it needs no secret:

```bash
* * * * *  curl -fsS -m 5 http://localhost:8080/health > /dev/null || kill -HUP "$(cat ~/server.pid)"
```

Or monit, for example — have it only signal Folio, never start it (that would need the
passphrase):

```text
check process server with pidfile /home/me/server.pid
    if failed host localhost port 8080 protocol http request "/health"
        then exec "/bin/sh -c 'kill -HUP $(cat /home/me/server.pid)'"
```

**From the inside**: make the command a small script that runs the server and a check next to it,
and stops the server when the check fails; the script then ends, and `--restart` runs it again:

```sh
#!/bin/sh
# run-server.sh: ./server, stopped when /health stops answering.
./server & server=$!
trap 'kill "$server" 2>/dev/null' TERM INT HUP
( while sleep 30; do
      curl -fsS -m 5 http://localhost:8080/health > /dev/null || { kill "$server" 2>/dev/null; exit; }
  done ) &
checker=$!
wait "$server"; status=$?
kill "$checker" 2>/dev/null
exit "$status"
```

```bash
folio exec --secrets --vars server.vars --restart --detach --log ~/server.log -- ./run-server.sh
```

The `trap` passes Folio's TERM on to the server, so stopping Folio stops it too.

### Started at boot, with no one there

A job that must start by itself — at boot, from systemd or launchd — has no one to type a
passphrase, so it cannot open the store. Give it only what it needs, in an export locked to a key
of the machine's own:

```bash
# on the machine, once: a key of its own, with no passphrase, and its public key
gpg --batch --passphrase '' --quick-generate-key "job@machine" default default never
gpg --armor --export job@machine > machine.asc
# here: only what the job needs, locked to that key (to "a passphrase on the export's own key
# too?", keep the default, no: nobody will be there to type it)
folio export --secrets --vars job.vars --to machine.asc -o job.folio
# on the machine, from the unit, at boot — no store, nothing asked:
folio exec --from job.folio --secrets --vars job.vars -- ./job.sh
```

Anyone who can act as that machine's user can open `job.folio`, but it holds only the job's
items, never the store or its key. Change a value: export it again. (Or name a passphrase file
with [`FOLIO_STORE_PASSPHRASE_FILE`](#never-asked-on-a-machine-you-trust) — the whole store,
then, for anyone who can read the file.)

The machine's key has no passphrase, so what keeps the items is the file permissions alone:

- **Who can open it.** Whoever can read that user's `~/.gnupg` and `job.folio` has the values.
  Run the job as an account of its own, kept for it, with `~/.gnupg` at `700` and `job.folio` at
  `600`.
- **Who can replace it.** The machine's public key is no secret: anyone who has it can make a
  `job.folio` of their own, that opens just as well, with values they chose. And `job.vars` says
  which variables the job gets, `job.sh` what runs. So all three — and the folders they are in —
  are that account's own and only it can write them. Folio refuses a `--from` file that is not
  yours, or that others can write.

### What is exposed

The values are in Folio's memory and in the command's environment while the job runs —
anything that runs as you (or as root) can read both, as it could read the command's
environment with a plain `folio exec`. Nothing is written to a file, the log included, unless the
command itself prints a value. The passphrase is not kept anywhere: Folio has no way to read the
store again, and needs none.

- **gpg-agent** is not Folio: it keeps the passphrase you typed for its usual time (10 minutes
  after its last use, by default), as it does for any gpg command. Add `--fresh-passphrase` and it
  forgets it as soon as the values are read — before the first run.

- **The log** may still get a value the command prints, so Folio keeps it private: it makes a new
  one `600`, and refuses one that is a symbolic link, someone else's, or one others can read or
  write (`chmod 600 <file>`). A `--pid-file` is refused too when it is a symbolic link or not yours.
- **No core dump.** Folio turns its own core dumps off before it reads a value, so a crash or a
  `kill -QUIT` cannot write the values to a file. The command gets the limit Folio was started with.
- **Swap.** A shell cannot lock its memory, so on a machine that swaps, the values can be paged out
  to disk with the rest of Folio's memory — as they can be with the command's. On a machine where
  that matters, use encrypted swap, or none.

---

## Just the output

What a command gives you — a text, a secret, a list — goes to **stdout**; everything Folio says
about it goes to **stderr**: the picture of an export's locks, the note before gpg asks for a
passphrase, `The generated … is:`, `Copied … to clipboard`, `folio shell: loaded …`, warnings and errors. So
`user=$(folio show text --from app2-prod gh/user)` gets only the text, and `2>/dev/null` hides
the rest.

`-q` (`--quiet`) leaves those notes out, for when you know what comes next — in a script, or a
command you run often. It goes with every command, anywhere before a `--`:

```bash
folio -q show text --from app2-prod gh/user
folio show secret -c -q web/github          # copies it, says nothing
```

Or for every command, from your shell's profile:

```bash
export FOLIO_QUIET=1     # 0, or unset, to turn it off
```

- **Still said:** errors, warnings (an unsafe store folder, a secret left out without
  `--secrets`) and every question. gpg's own prompt still asks for a passphrase.
- **Not for `grep text` and `grep secret`**: there, `-q` and `--quiet` are grep's own, as typed;
  `FOLIO_QUIET=1` still applies.
- `-q` was once refused as `pass`'s `--qrcode`; it never reaches `pass` now, and there is still no
  QR code.

