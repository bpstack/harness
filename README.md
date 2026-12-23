# harness

Rules, commands and a security agent for working with AI coding tools, the same
in every project. For **Claude Code**, and for **opencode** if you use it.

It writes one block of shared rules into each project's `AGENTS.md` and never
touches the rest of the file. It is not a project template and generates no
code.

> **Status: early.** It works, it is tested, and it is applied to itself.

## Install — once per machine

Needs Node 24 and pnpm. Without `--apply`, every command only shows what it
would do.

```bash
git clone https://github.com/bpstack/harness.git
cd harness
pnpm install --frozen-lockfile
pnpm run sync:global --dest ~              # PowerShell: --dest $HOME
pnpm run sync:global --dest ~ --apply
```

- **`--dest` is your home, not `~/.claude`**: the folders are created under it.
- **opencode** is written when `~/.config/opencode` exists, or with
  `--opencode`.
- **Keep the clone**: the commands run its scripts.
- Install both tools with their own installers, not `npm i -g` under fnm or nvm:
  that leaves one copy per Node version.

## Use it in a project

Open Claude Code or opencode and run, once per project:

```
/init-project <path-to-project>
```

It writes `AGENTS.md`, asks what only you can answer, and reports what the
project is missing. `CLAUDE.md` and `docs/DECISIONS.md` are created only if they
do not exist. An existing `AGENTS.md` keeps all its text. A project with Node
code has to use pnpm.

| Command           | What it does                                                       |
| ----------------- | ------------------------------------------------------------------ |
| `/init-project`   | Sets up a project                                                  |
| `/propagate`      | Refreshes the shared rules, and settles clashes with the project's |
| `/before-commit`  | Runs the project's checks, reads the diff and audits dependencies  |
| `/commit-all`     | Groups pending changes into Conventional Commits; never pushes     |
| `/find-dead-code` | Reports unused code; never deletes it                              |
| `/write-docs`     | Writes documentation where the project already keeps it            |

## Security

Each project declares a level in its `AGENTS.md`, and the `security` agent
reviews to that depth:

- **L1** — no accounts, money, personal data or backend of its own: a direct
  review.
- **L2 / L3** — more at stake: findings cite OWASP ASVS 5.0 requirements by id,
  copied from [the sheet this repo ships](./reference/security/asvs.md), never
  from memory.

The agent reports and never edits. In opencode its shell is limited to a list of
`git` commands; Claude Code cannot express that list, so there the limit is an
instruction. A monthly workflow checks the sheet against OWASP.

## What it believes

- **`AGENTS.md` is the source**, and `CLAUDE.md` only imports it, so every tool
  reads the same rules.
- **Done means verified by CI**, not asserted by the AI.
- **The AI proposes and commits; the person decides** what is installed and what
  is pushed.
- **Secrets are not read without permission**, because what the AI reads enters
  the conversation.
- **Decisions are appended, never rewritten**, in `docs/DECISIONS.md`.

The rules are in [`layer1.md`](./layer1.md), and the reasons in
[`docs/DECISIONS.md`](./docs/DECISIONS.md).

## Update

```bash
git pull
pnpm install --frozen-lockfile
pnpm run sync:global --dest ~ --apply      # the machine
```

Then, only if `layer1.md` changed, `/propagate <path-to-project>` in each
project. `pnpm run sync:check` says whether the machine is behind the clone.

## Remove

```bash
pnpm run propagate --remove ../a-project            # add --apply to write
pnpm run sync:global --dest <folder> --remove       # add --apply to write
```

- **In a project**, `AGENTS.md` and `CLAUDE.md` are never deleted: only the
  shared block goes.
- **On a machine**, only files carrying the harness mark, and the reference
  files if the install seal is there.
- With neither mark nor seal it removes nothing.

## Working on the harness

```bash
pnpm run verify    # formatting, leaked names and paths, links, tests: what CI runs
```

[`AGENTS.md`](./AGENTS.md) says how work is done here, and
[`reference/traps.md`](./reference/traps.md) which environment problems have
already bitten. The harness is written with the official documentation in hand:
[Memory](https://code.claude.com/docs/en/memory),
[Best practices](https://code.claude.com/docs/en/best-practices),
[Skills](https://code.claude.com/docs/en/skills) and
[Sub-agents](https://code.claude.com/docs/en/sub-agents) for Claude Code, and
the [opencode docs](https://opencode.ai/docs/).

## License

[MIT](./LICENSE), except `reference/security/`, which adapts the OWASP ASVS
under CC BY-SA 4.0: [`LICENSE-EXCEPTIONS.md`](./LICENSE-EXCEPTIONS.md).
