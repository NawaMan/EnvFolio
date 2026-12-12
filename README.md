<p align="center"><img src="logo-on-dark.svg" alt="EnvFolio" width="160"></p>

# EnvFolio

**EnvFolio** (Folio for short, after its command) runs a command with your secrets and settings as
environment variables, kept in a [`pass`](https://www.passwordstore.org/) store — the way `op run`
and `aws-vault exec` do, with nothing but bash, `pass` and `gpg`.

```bash
folio exec --secrets gh/token -- gh release list     # gh gets GH_TOKEN
```

- **Two kinds of item.** A *secret* is encrypted, as in `pass`. A *text* is a plain value — a URL,
  a user name, a region — kept readable but signed, so a changed one is caught. "Item" means
  either.
- **Built on `pass`.** The store is a `pass` store with a git history; `pass` itself can still
  read every secret in it.
- **Easy to move.** One command each to back up, restore, export and import items.
- **Made for places you don't fully trust.** Export only what a cloud machine needs, locked to
  its key, and run there with no store at all. One motivation is a cloud CodingBooth, where users
  can put their sensitive items for themselves to use inside the booth, in a way that
  `CodingBooths.online` (the provider) never needs to touch the actual secrets.

[![Latest release](https://img.shields.io/github/v/release/NawaMan/EnvFolio?label=latest%20release)](https://github.com/NawaMan/EnvFolio/releases/latest)

Videos and articles:
[nawaman.github.io/EnvFolio](https://nawaman.github.io/EnvFolio/) ·
Install: [below](#install) ·
Every command, with examples: [MANUAL.md](MANUAL.md) ·
What changed: [CHANGELOG.md](CHANGELOG.md) ·
Download: [the latest release](https://github.com/NawaMan/EnvFolio/releases/latest)

## Install

With [Homebrew](https://brew.sh) (macOS or Linux):

```bash
brew install nawaman/tap/folio
```

Without Homebrew, with the install script:

```bash
curl -fsSL https://raw.githubusercontent.com/NawaMan/EnvFolio/main/install.sh | bash
```

It downloads `folio` from the latest release, checks it against the release's `SHA256SUMS`, and
puts it in `~/.local/bin` — no sudo. `| FOLIO_INSTALL_DIR=<folder> bash` puts it elsewhere,
`| FOLIO_VERSION=1.0.1 bash` installs that release. Read
[install.sh](install.sh) first if you'd rather. Run it again to upgrade.

Or by hand — Folio is one bash script. Download `folio` and `SHA256SUMS` from the
[latest release](https://github.com/NawaMan/EnvFolio/releases/latest), check it, make it
executable and put it on your `PATH`:

```bash
cd "$(mktemp -d)"
curl -fsSLO https://github.com/NawaMan/EnvFolio/releases/latest/download/folio
curl -fsSLO https://github.com/NawaMan/EnvFolio/releases/latest/download/SHA256SUMS
sha256sum -c SHA256SUMS            # macOS: shasum -a 256 -c SHA256SUMS
chmod +x folio && mkdir -p ~/.local/bin && mv folio ~/.local/bin/
folio version
```

If `folio version` is not found, `~/.local/bin` is not on your `PATH` (often the case on macOS):
add `export PATH="$HOME/.local/bin:$PATH"` to your shell's rc file, or move `folio` to another
folder on it. To upgrade, do the same with the new release; to uninstall, delete the file
(either way you installed it).

For Tab completion of commands, options and item names, add `eval "$(folio completion bash)"` to
`~/.bashrc`, or `eval "$(folio completion zsh)"` to `~/.zshrc`. Homebrew installs it for you, for
shells that load completion from Homebrew's folders (see
[`folio completion`](MANUAL.md#folio-completion)).

### Dependencies

- `bash` 3.2 or newer (the one macOS ships is enough)
- `pass`, `gpg`, `git`, `tree`, `tar`, `gzip`
- one clipboard tool, only for `-c`: `pbcopy` (macOS), `wl-copy` (Wayland) or `xclip` (X11)
- optionally, a GUI pinentry to have gpg ask for passphrases in a window — see
  [Passphrase prompts in a window](MANUAL.md#passphrase-prompts-in-a-window-gui)

```bash
brew install pass gnupg tree          # macOS
sudo apt install pass gnupg git tree  # Debian / Ubuntu
```

`gpg` 2.4 is fine. 2.5.21 or later can also make a post-quantum key — see
[Updating gpg for post-quantum keys](#updating-gpg-for-post-quantum-keys). On Windows, Folio
runs in WSL.

## Quick start

```bash
folio init                                  # make the store, and a GPG key for it if you want one
folio insert secret gh/token                # asks for the secret, never shows it
folio insert text -t eu-west-1 aws/region   # a text can be given on the command line
folio ls                                    # both, as a tree

folio exec --secrets gh aws -- ./release.sh    # gets GH_TOKEN and AWS_REGION
folio shell --secrets gh                       # a shell with GH_TOKEN; `exit` to leave
```

Texts load by default; a secret loads only with `--secrets`. Use `--names` to see which variable
gets what without reading any value:

```bash
folio exec --secrets --names gh aws -- ./release.sh
```

## Learn it, step by step

New to Folio? Try these in order. Each step is short, and links to where it is explained.

1. **See what it is for.** Watch or read
   [EnvFolio](https://nawaman.github.io/EnvFolio/ep001-envfolio-intro-article.html) (the
   problem it solves), then [By design](https://nawaman.github.io/EnvFolio/ep002-by-design-article.html)
   (how it is built, and why you can trust it).
2. **Install it**, with its [dependencies](#dependencies). Check it with `folio version`.
3. **Try it in a store of its own**, away from your own keys and store:
   `export GNUPGHOME="$(mktemp -d)" FOLIO_STORE_DIR="$(mktemp -d)/store"`. Close the terminal to
   leave it behind.
4. **Make a store and put items in it**: `folio init`, `folio insert secret`, `folio insert text`
   and `folio ls`, as in the [Quick start](#quick-start) and in
   [Get started](https://nawaman.github.io/EnvFolio/ep003-get-started-article.html). See how a
   [text and a secret](#texts-and-secrets) differ.
5. **Run a command with them**: `folio exec` and `folio shell`. Use `--names` first, to see which
   variable gets what without reading a value; add `--secrets` for the secrets. See
   [Naming the variables](#naming-the-variables).
6. **Write a vars file for a project**: the names your app needs and where each value comes from.
   `folio check vars`, then `folio exec --names --vars`, then run it. The file holds no value, so
   it can be committed. See [Vars files](#vars-files).
7. **Take it to another machine**: `folio export` one locked file, and `folio exec --from` it where
   there is no store; or keep the store in sync with git. See
   [One contract, many environments](#one-contract-many-environments) and
   [Syncing the store with git](#syncing-the-store-with-git).
8. **Know what it protects, and what it does not**: [Security model](#security-model). Folio is
   one bash script: read [`folio`](folio) itself.
9. **Look up the rest** in [MANUAL.md](MANUAL.md): every command, with examples, and
   `folio help <command>`.

## Texts and secrets

| | Secret | Text |
| --- | --- | --- |
| Stored as | `<name>.gpg`, encrypted to the store's key | `<name>.txt`, plain, plus a signature `<name>.txt.sig` |
| Reading it | needs the key's passphrase | needs no passphrase; refused if changed outside Folio |
| `exec` / `shell` | only with `--secrets` | loaded by default |
| `show -c` | clipboard cleared after 45 seconds | clipboard not cleared |
| For | tokens, passwords, private keys | URLs, user names, regions, ports — anything not secret that must not be tampered with |

A text and a secret can share a name. The commands always say which kind they mean:
`folio show secret web/github`, `folio show text web/github` — so a secret is never shown by
accident.

A name is letters, digits, `_`, `-` and `.`, in folders split by `/`; a folder at the front may
start with `@`, a *namespace* (`@app2/@prod/db/pass`). Folio makes no other name — no `=`, no blank,
no `+` — and takes one already in the store (from plain `pass`, say) as it is. See
[Names](MANUAL.md#names).

## Commands

| Command | What it does |
| --- | --- |
| `folio init` | Create the store (and its GPG key, or use one you have) |
| `folio path` | Print the store's folder |
| `folio backup` / `restore` | The whole store and its key, in one file and back |
| `folio export` / `import` | Some items, in one locked file and into another store |
| `folio ls [text\|secret]` | List items, as a tree or flat — of the store, or with `--from`, of an export file; with `--tag`, those carrying a tag; with `--use`, a namespace's |
| `folio info <name>` | What is known about one item, never its value: size, variable, created/modified (from git), its signature or the keys it is encrypted to |
| `folio tag add` / `rm` / `ls` | Your own labels on items, like hashtags — kept plain, shown by `info`, listed by `ls --tag <tag>`, picked by `exec`, `shell` and `export --tag <tag>`, and carried by `mv`, `cp`, `backup` and `export` |
| `folio note set` / `edit` / `show` / `rm` / `ls` | Your own words about an item, written like a git commit message: a first line (80 characters at most), then Markdown — kept plain, shown by `info`, and carried by `mv`, `cp`, `backup` and `export` |
| `folio <action> text\|secret` | `show`, `insert`, `edit`, `generate`, `rm`, `mv`, `cp`, `find` (by name), `grep` (by value) |
| `folio generate text\|secret --as uuid\|hex\|int` | A UUID (any version), random hex or a number in a range, instead of random characters |
| `folio rotate [text\|secret] <name>` | A new value for a generated item, made the way it was made then (kept in `<name>.txt.gen` / `.gpg.gen`) |
| `folio exec` | Run a command with items as environment variables — once, again whenever it exits (`--restart`), every so often (`--every 1h`), or at set times (`--cron '30 2 * * *'`) |
| `folio shell` | Start a shell with items as environment variables |
| `folio check vars` | Check how vars files are written |
| `folio vars ls` / `populate` | List the items vars files name; ask for the ones the store does not have (a text or a secret?) |
| `folio completion bash\|zsh` | Print the Tab completion script |
| `folio help [command]`, `folio version` | Help and version |

The kind can come first too: `folio secret show` is `folio show secret`. Every command takes
`--fresh-passphrase` to have gpg-agent forget the store key's passphrase when it starts and ends,
and `-q` (`--quiet`) to leave out the notes on what happens next: only the output, on stdout (the
notes go to stderr either way).
Details: [MANUAL.md](MANUAL.md).

## Naming the variables

An item's variable name comes from its path:

1. a top folder whose name starts with `@` — a *namespace* — is dropped, or with `--use`, the
   namespaces it names;
2. `/`, `-` and `.` turn into `_`;
3. it is uppercased.

| Item | Variable |
| --- | --- |
| `gh/token` | `GH_TOKEN` |
| `@me/gh/token` | `GH_TOKEN` |
| `gh/api-key` | `GH_API_KEY` |
| `gh/api+key` (made with plain `pass`) | none — not a valid name; left out with a warning |

Namespaces can nest from the front of the path — `@app1/@prod/db/user` — but naming drops only the
top one: items under a nested namespace are left out, with a note to add `--use @app1/@prod`,
which peels the whole prefix (see [One contract, many environments](#one-contract-many-environments)).
Folio makes no name with an `@` after a folder without one; in such a name from plain `pass`,
`@` is an ordinary character: `gh/@work/token` is not a valid variable name.

To pick the name yourself, write `VAR=<name>` on the command line:

```bash
folio exec --secrets GITHUB_TOKEN=gh/token -- gh release list
```

## Vars files

A vars file says what a command needs, by its own names, and where each value comes from —
`@{name}` is an item, `${NAME}` a variable already set, and `@{=name}` the variable the item is
named by when it is set, else the item:

```bash
# deploy.vars
GITHUB_TOKEN=@{gh/token}                  # gh/token, as GITHUB_TOKEN
AUTH=Bearer @{gh/token}                   # put into a longer value
REGION=@{aws/region:-${AWS_REGION}}       # with a fallback when the item is not there
@{aws/*}                                  # every item under aws/, each named by its path
@{=db/pass}                               # DB_PASS as it is set (in CI, say), else db/pass
```

```bash
folio check vars deploy.vars                      # check how it is written (no store needed)
folio vars ls deploy.vars                         # the items it names
folio vars populate deploy.vars                   # ask for the ones the store does not have
folio exec --secrets --names --vars deploy.vars   # show where each variable would come from
folio exec --secrets --vars deploy.vars -- ./deploy.sh
```

With `--vars`, the command gets only what the file sets. A secret still needs `--secrets`. See
[From a vars file](MANUAL.md#from-a-vars-file).

## One contract, many environments

> **Experimental:** `--use` may change in a later version.

Keep each environment's items under its own namespace, and pick one at run time with `--use`. It
takes every item under the namespace as if the namespace were not in its path:

```
server/port                      (T)  22
@app2/@prod/server/{db, user}    (T)
@app2/@prod/server/password      (S)
@app2/@staging/server/...
```

```bash
# server.vars — the contract, written once for the app
DB_USER=@{server/user}
PGPASSWORD=${SERVER_PASSWORD}
DB_URL=postgres://${SERVER_USER}@${SERVER_DB}:${SERVER_PORT:-5432}/app
```

```bash
folio exec --secrets --vars server.vars server --use @app2/@prod -- ./deploy.sh
```

`server` and `--use @app2/@prod` load `server/port` and prod's `server/db`, `server/user` and
`server/password` as `SERVER_PORT`, `SERVER_DB`, `SERVER_USER` and `SERVER_PASSWORD`, and the vars
file builds what the command gets from them. Where two give the same item, the one typed last
wins. Or export one file per environment and run where there is no store:

```bash
folio export --secrets server --use @app2/@prod -o app2-prod.folio                  # here
folio exec --from app2-prod.folio --secrets --vars server.vars --all -- ./deploy.sh   # there
```

See [Feeding a command](MANUAL.md#feeding-a-command-contract-store-and-namespaces).

## Running unattended

For a job that runs while nobody is there to type the passphrase — a server kept running, a sync
every hour, a backup at night — Folio asks once, then keeps the **values** (never the passphrase)
in its memory and runs the command again and again:

```bash
folio exec --secrets --vars server.vars --restart --detach --log ~/server.log --pid-file ~/server.pid -- ./server
folio exec --secrets gh --every 1h -- ./sync.sh
folio exec --secrets db --cron '30 2 * * *' -- ./backup.sh
```

`--detach` goes on in the background; `kill -HUP <pid>` runs the command again at once, for a
health check. See [Running unattended](MANUAL.md#running-unattended): what ends it, health checks,
and a job started at boot with no one there.

## Security model

What Folio does:

- **Secrets never go on a command line, into a file, or on the screen** unless you ask to see
  one. They are read at a hidden prompt or from a pipe and handed to `pass` on stdin; there is no
  option that takes a secret as an argument.
- **`exec` and `shell` are the one exception, on purpose:** with `--secrets`, they put secrets
  into the command's environment — that is their job. Anything running as you can read a
  process's environment (`/proc/<pid>/environ` on Linux), so run only commands you trust.
  `--debug` and `--confirm` show what a run will load before any value is read.
- **Texts are signed.** A text changed, or signed by another key, outside Folio is refused, and
  the message says how to see what changed.
- **Tags are plain labels**, readable in the store as the names are, and not signed: never put a
  secret in one.
- **Notes are plain too**, and not signed: say in one how to renew a secret, never the secret.
- **The store folder is private** (`700`). Folio warns whenever it belongs to someone else or
  other users can get into it.
- **The clipboard** is cleared after 45 seconds for a secret (`PASSWORD_STORE_CLIP_TIME`).
- **An export is always locked**, with a passphrase or to a public key (`--to`), and carries a
  key made for it alone — your store's key never leaves your machine. That key can have a
  passphrase of its own too, if you say so when you export, and be post-quantum (`--key-type
  pqc`; classical by default, so any gpg opens the file).
- **A backup holds the store's secret key** (still protected by its passphrase), the texts, the
  tags, the notes and the names of the secrets. `--encrypt` locks the whole file with a passphrase of its
  own. Keep it somewhere safe and offline.

What it does not do: protect against someone who already runs code as you, or as root. The secrets
are as safe as your GPG key and its passphrase.

## Syncing the store with git

The store is a git repository, and every change is committed. Folio has no `push` or `pull`,
but you can add a remote yourself — a **private** one: the texts and the names of the secrets are
plain in it, and the secrets are encrypted to your key.

On the first machine, back up with the history, and push:

```bash
folio backup --history /media/usb
cd "$(folio path)"
git remote add origin git@example.com:me/folio-store.git
git push -u origin HEAD
```

On another machine, restore that backup (it brings the key and the same history), then pull and
push as usual:

```bash
folio restore /media/usb/backup-…--folio.tar.gz
cd "$(folio path)"
git remote add origin git@example.com:me/folio-store.git
git fetch origin && git branch -u "origin/$(git branch --show-current)"
git pull
```

Without `--history`, a restore starts a new history that cannot be pulled into.

`folio backup` and `folio restore` alone, or `folio export` and `import`, also move items
between machines without a remote.

## Using `pass` directly

The store is kept apart from your own `~/.password-store`. Point `pass` at it to read a secret:

```bash
PASSWORD_STORE_DIR="$(folio path)" pass show gh/token
```

Texts are not `pass` entries: they are the `.txt` files next to the secrets.

## Environment variables

- `FOLIO_STORE_DIR` — the store's folder. Defaults to `$HOME/.folio`.
- `FOLIO_FILE_DIR` — a folder of `.folio` export files, so one is named without its path:
  `--from app2-prod` is `$FOLIO_FILE_DIR/app2-prod.folio`, for `exec`, `shell`, `show`, `ls`,
  `import` and `export -o`. A name ending in `.folio` is always a path. See
  [An export's path, or its name](MANUAL.md#an-exports-path-or-its-name).
- `FOLIO_STORE_PASSPHRASE_FILE` — a file of yours only (`chmod 600`) whose first line is the store
  key's passphrase, so it is never asked — for a machine you trust. See
  [Never asked, on a machine you trust](MANUAL.md#never-asked-on-a-machine-you-trust).
- `FOLIO_FRESH_PASSPHRASE` — set to `1` to have gpg-agent forget the store key's passphrase when
  each command starts and ends, as `--fresh-passphrase` does. See
  [Leave no passphrase behind](MANUAL.md#leave-no-passphrase-behind).
- `FOLIO_QUIET` — set to `1` to leave out the notes on what happens next (the picture of an
  export's locks, `Copied …`), as `-q` does. See [Just the output](MANUAL.md#just-the-output).
- `FOLIO_SHELL` — set to `1` inside `folio shell`, for your prompt to show.
- `pass`'s own settings apply too, such as `PASSWORD_STORE_CLIP_TIME` (how long a copied secret
  stays) and `PASSWORD_STORE_GENERATED_LENGTH` (the length of `generate`).

## Design principles

- Follow what `pass` does as much as possible.
- Users of `pass` should be able to get to their secrets using `pass` directly.
- It must be clear when secrets are involved. The CLI uses the word "secret" explicitly, to avoid
  exposing secrets by accident.
- Simplify things when possible (opinionated).
- Explain clearly so there is no confusion.
- Plain, linear bash, so anyone can read it and see that no secret is sent anywhere.

## Why not …?

- **`pass` alone** — Folio *is* a `pass` store; it adds texts, running commands with items as
  variables, vars files, namespaces, and backup/export in one file.
- **`op run`, `aws-vault exec`** — the same idea, without an account or a service: the store is
  files and a GPG key on your machine.
- **`.env` files, `direnv`** — those keep values in plain files next to the code. With Folio,
  a vars file holds the names and the store holds the values.
- **`sops`** — encrypts whole config files for a team in a repository. Folio is a personal
  store that hands values to commands.

## Limitations

- The store key's expiry is not watched: once it expires, adding or changing items fails, and
  there is no command yet to extend or rotate the key.
- No `push`/`pull` of its own — see [Syncing the store with git](#syncing-the-store-with-git).
- Windows only through WSL.
- `--use` is experimental.

## Development

Folio is one bash script, [`folio`](folio), with [bats](https://github.com/bats-core/bats-core)
tests in `tests/`. It is developed in a [CodingBooth](https://codingbooth.io): a container with
every tool in it (bash 3.2 and 5, `pass`, `gpg`, `bats`, `shellcheck`, `tmux`). On your machine
you need only Docker, git and [`just`](https://just.systems). The first `just` command builds the
booth, which takes a few minutes; after that each one starts in seconds.

### The loop

1. **Get the code**, and make a branch for your change:

   ```bash
   git clone https://github.com/NawaMan/EnvFolio.git && cd EnvFolio
   git checkout -b my-change
   ```

2. **Change `folio`.** Read [AGENTS.md](AGENTS.md) first, for the rules: bash 3.2 (no bash 4
   features), Linux and macOS both, and never a secret on a command line, in a file or on the
   screen.
3. **Try it by hand**, in the booth, in a store of its own. Tests and tries never touch your real
   store or keys:

   ```bash
   ./booth shell --run                  # a shell in the booth; `exit` to leave
   export GNUPGHOME="$(mktemp -d)" FOLIO_STORE_DIR="$(mktemp -d)/store"
   ./folio init                         # this checkout's folio, not an installed one
   ```

4. **Test what you changed**, while you work: `just test tests/<area>` (a folder) or
   `just test tests/<area>/<file>.bats`. The tests are a folder per area (`tests/vars/`,
   `tests/exec/`, …). Add one for what you changed: each test makes its own throwaway store and
   GPG home (see `test-helpers/`).
5. **Lint**: `just lint` (`shellcheck` on every script).
6. **Run everything** before you commit: `just test-all`, under bash 3.2 (what macOS ships) and
   bash 5. It takes a while.
7. **Update the docs with the code**: the command's help text in `folio` (Tab completion reads its
   `Options:`), [MANUAL.md](MANUAL.md), this README where it says the same thing, and
   `## Unreleased` in [CHANGELOG.md](CHANGELOG.md).
8. **Push your branch** and open a pull request. GitHub's _Check_ runs `shellcheck` and every
   test on Linux (bash 5) and macOS (bash 3.2).

### The `just` recipes

`just` lists them in two groups:

| Group | Recipe | For |
| --- | --- | --- |
| `develop` | `just test [paths]` | Some tests, or all, under bash 5: while you work |
| | `just lint` | `shellcheck` on every script |
| | `just test-all` | Every test under bash 3.2 and bash 5: before you commit |
| | `just test-bash32`, `just test-bash5` | Every test under one bash |
| `todo workflow` | `claude`, `pickup`, `start`, `ready`, `land`, `close`, `discuss` | The maintainer's own way of working with Claude Code and a todos app. They need its token in the store: you can leave them alone |

### Where things are

- `folio`: the whole tool. `install.sh`: the install script.
- `tests/<area>/*.bats`: the tests; `tests/test-all.sh` runs them all. `test-helpers/`: the stores
  and data they set up.
- `tools/x-ray.sh`: shows how a file Folio wrote is locked and what it holds, never a secret value.
- `.github/workflows/`: _Check_ (every push), _Release_, _Pages_. `site/`: the videos and
  articles site, built from the EnvFolioPromotion repo.
- `.booth/`: the booth's setup. [AGENTS.md](AGENTS.md): the conventions in full.

A release is made by the maintainer with the _Release_ workflow; see
[AGENTS.md → Releasing](AGENTS.md#releasing).

## Updating gpg for post-quantum keys

A post-quantum key needs gpg 2.5.21 or later on every machine that opens the store, a backup of
it, or an export locked to it. Check with `gpg --version`. If it is older, Folio keeps working
with classical keys, but it cannot make, restore or open post-quantum ones.

- **macOS** — install gpg with [Homebrew](https://brew.sh): `brew install gnupg` (or
  `brew upgrade gnupg`). If `gpg --version` still shows an older one (for example GPG Suite's),
  put Homebrew's `bin` folder ahead of it on your `PATH`.
- **Linux** — if your distribution's package is already 2.5.21 or later, upgrading it is enough.
  Many still ship 2.4; then install gpg with [Homebrew on Linux](https://docs.brew.sh/Homebrew-on-Linux)
  (`brew install gnupg`) and put its `bin` folder ahead on your `PATH`, or build it from
  [gnupg.org](https://gnupg.org/download/). gpg 2.5.23 and 2.5.24 as released have a bug
  ([T8469](https://dev.gnupg.org/T8469)): they cannot use an ECDH key (such as gpg's default,
  cv25519) imported without a passphrase. Homebrew's has the fix; building it yourself, add the
  two commits linked from that bug, or take a later 2.5. Ubuntu's 2.4.8 (with libgcrypt 1.12.0)
  has a bug of its own that looks alike: it often cannot use a cv25519 key it has just imported,
  with a passphrase or without. An export made with Folio 1.1.0 or later has an RSA key, which
  both can use; one made before has a cv25519 key — export it again, or open it with Homebrew's
  gpg. `folio restore` imports the store's own key into your keyring: if that key is cv25519, as
  gpg makes by default, use Homebrew's gpg there.
- **Windows** — Folio runs in WSL: follow the Linux steps there.

Then stop the old gpg-agent, so the new gpg starts its own: `gpgconf --kill all`. `pass` uses a
command named `gpg2` instead of `gpg` when there is one: if `gpg2 --version` shows an older gpg,
remove it or put the new one first.

## License

[MIT](LICENSE.md)
