# harness

A reusable foundation for AI projects: rules, agents, templates, and commands.

> **Status: early.** The generator, `propagate` and `sync-global` work and are
> tested. The scaffolding this repo demands of every project it sets up is
> applied to itself: pinned Node, pnpm, LF line endings, and CI from the first
> commit. **If it cannot start itself correctly, it has no business starting
> anything else.**

## What it does, in one pass

`sync-global` installs the harness on a machine, once: the subagents, the
commands and the reference material, into the folders each tool reads — and it
carries **guards** that fail the build rather than warn: leaked private names
and broken links.

After that, `/init-project` is what does the per-project work: it writes a
repo's first `AGENTS.md`, the file every agent reads before touching anything.

1. **It looks at the repo first** — the package manager and the scripts that
   exist — and says what it found and why, so a wrong guess can be argued with.
2. **One file, two layers.** Layer 1 is the same text in every project, copied
   between marks. Layer 2 is everything else in the file — what only this
   project knows, and the harness never touches it.
3. **It only ever rewrites layer 1.** `CLAUDE.md` and `docs/DECISIONS.md` are
   created where they are missing, and never overwritten. Everything outside the
   marks survives byte for byte, which is what makes it safe to run again on a
   repo someone has been editing by hand.
4. **It refuses when it should.** An existing `AGENTS.md` gets layer 1 added and
   keeps its own text; a repo on another package manager is turned away, and
   marks that do not pair are not guessed at.

## Why it is like this

Opinions this harness imposes, stated up front rather than discovered by
tripping over them:

- **pnpm, never npm**, in a repo with Node code, and its settings in
  `pnpm-workspace.yaml`. From pnpm 11 a setting left in `.npmrc` is ignored, and
  pnpm does not warn.
- **`AGENTS.md` is the source; `CLAUDE.md` is a pointer** to it. Two files with
  the same content diverge, and only one tool reads the second.
- **Two layers, one file.** Not one file per concern: an agent reads what is in
  front of it, and rules split across four documents get read as one or not at
  all.
- **One `DECISIONS.md`, append-only.** A decision that changes is not edited;
  another is appended that revises it, and the old one is marked.
- **Every rule brings its consequence**, in one line. If the tool already says
  it when it fails, the rule is noise.
- **Guards fail, they do not warn.** A check that passes while doing nothing is
  worse than no check, which is why `lint` must fail on warnings.
- **Dry run by default.** Anything that writes into someone else's repo shows
  what it would do first, and deletions are listed by name.

## What is here

| Path                                                       | What it is                                                                                                                   |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [`layer1.md`](./layer1.md)                                 | The invariants copied into every project                                                                                     |
| [`templates/`](./templates/README.md)                      | The moulds each project document is written from, including [`ci.yml`](./templates/ci.yml)                                   |
| [`reference/`](./reference/)                               | What agents open on demand: [`traps.md`](./reference/traps.md), the ASVS sheet, the guides `/init-project` reads             |
| [`agents/`](./agents/) · [`commands/`](./commands/)        | The global harness, in a neutral format                                                                                      |
| [`bin/`](./bin/) · [`lib/`](./lib/) · [`tests/`](./tests/) | The commands and the guards: `bin/` holds the effects, `lib/` the decisions, so what decides is tested without touching disk |

## Using it

Two steps, and only two, to get running.

### 1. Install the harness — once per machine, with pnpm

```bash
pnpm run sync:global --dest ~              # what it would write
pnpm run sync:global --dest ~ --apply
```

```powershell
pnpm run sync:global --dest $HOME          # PowerShell: `~` is not expanded
pnpm run sync:global --dest $HOME --apply
```

🔴 **In PowerShell, `~` reaches the script as a literal `~`**: PowerShell does
not expand it for a native command. It would resolve to a folder named `~` under
the current directory, so `sync:global` refuses it, and refuses any `--dest`
inside this clone, before writing anything.

⚠️ **`--dest` is your home, not `~/.claude`.** The paths below are written
**under** it — `.claude/agents/`, `.claude/commands/`, `.claude/reference/` and
the seal at `.claude/harness/install.json`, which is what `/init-project` reads
to find this clone. Pointing it at `~/.claude` builds `~/.claude/.claude/` and
the dry run says `new` where it should say `changed`. _Measured on 2026-09-21,
by getting it wrong: 37 new against 5 changed._

Both harnesses are written from the same run — opencode wherever
`~/.config/opencode` already exists, and with `--opencode` where it does not
yet. See [Installing the agent CLIs](#installing-the-agent-clis).

📌 **`/commit-all` runs on Haiku in Claude Code**, whatever model the session
uses; in opencode it keeps the session's. Why, and what was measured: ADR-038 in
[`docs/DECISIONS.md`](./docs/DECISIONS.md).

### 2. Start a project — once per repo, with `/init-project`

```
/init-project <path-to-project>
```

Writes that repo's `AGENTS.md`, plus `CLAUDE.md` and `docs/DECISIONS.md` where
they are missing, asks what only the owner can answer (security level, where the
model gets this code wrong), and reports what is missing. **Re-running is
safe**: a repo whose layer 1 already matches is left alone.

Do not run `pnpm run init` yourself — `/init-project` is what calls it, after
asking the questions the raw script cannot.

### Maintenance, once a project is running

- **`pnpm run propagate ../a-project`** — refresh layer 1 after it changes here.
  `--apply` to write; without it, shows what would change.
- **`pnpm run propagate --remove ../a-project`** — take the harness back out.
  See [Taking it out again](#taking-it-out-again).
- **`pnpm run sync:check`** — has the deployed global copy drifted from step 1?

## Verify

```bash
pnpm install
pnpm run verify
```

`verify` is what the CI runs — the same command, not a promise that drifts. The
CI workflow itself is a template at [`templates/ci.yml`](./templates/ci.yml): it
installs with `--frozen-lockfile` and calls `pnpm run verify`: the same checks
on a clean machine, which is what a green on yours cannot prove.

## Taking it out again

```bash
pnpm run propagate --remove ../a-project            # what would go
pnpm run propagate --remove --apply ../a-project
pnpm run sync:global --dest <folder> --remove [--apply]
```

🔴 **This exists because installing something you cannot remove turns a trial
into a commitment.** It is `propagate` and `sync-global` run backwards, and it
leans on what those already built: the block marks in a project, and the harness
mark on every deployed agent and command.

**In a project**, the layer 1 block leaves the `AGENTS.md` and everything
outside it stays — the same promise, read backwards, checked on the real file
before anything is written. **The file itself is never deleted**: the rest was
written by a person, and no generator can put it back. **`CLAUDE.md` is never
deleted either**: it is one line, and removing it would change how Claude Code
loads what remains in `AGENTS.md` — a decision belonging to whoever owns the
repo, not to this tool. A repo that moved to another package manager can still
be cleaned.

**On a machine**, `sync:global --remove` takes the agents and commands that
carry the harness mark — in both tools, whether or not opencode is installed —
the install seal, and — only when the seal is there — the files under
`~/.claude/reference/` that this clone still ships. **With neither mark nor seal
it removes nothing** and says so: there is no way to tell our files from yours,
and guessing is not an option.

📌 **Files this harness has a mould for but does not generate** — the CI
workflow, `ROADMAP`, `TODO` and `docs/SESSION.md` — are **left alone**, and so
is the `docs/DECISIONS.md` that `/init-project` created. They came from a mould
once; what is written in them since is the project's.

⚠️ **What it cannot know:** whether somebody edited **inside** the marks,
against the instruction the marks themselves carry. That edit goes with the
block, and no reading of the file can tell it from generated text. Which is why
nothing is written without `--apply`, and the dry run prints what disappears.

## Commands and agents

- **[`agents/`](./agents/)** — reusable subagent prompts; today one, `security`.
  They are written in a neutral format and deployed by `sync-global` to the
  folder each tool reads. They carry the harness mark so `sync:global --remove`
  can identify them.
- **[`commands/`](./commands/)** — reusable agent commands (`init-project`,
  `propagate`, `before-commit`, `commit-all`, `find-dead-code`, `write-docs`).
  Like the agents, they are neutral source files that `sync-global` deploys to
  both Claude Code and opencode, adapting the frontmatter for each tool via
  [`lib/dialects.mjs`](./lib/dialects.mjs).

The same content, two target formats. [`lib/dialects.mjs`](./lib/dialects.mjs)
is the single place that knows how Claude Code and opencode declare permissions,
tools, and bash allow-lists.

## Who limits whose shell

The two tools do not restrict the same things, and the harness does not make
them match:

|                                 | Claude Code                  | opencode                |
| ------------------------------- | ---------------------------- | ----------------------- |
| **The `security` subagent**     | `Bash` **unrestricted**      | restricted to a list    |
| **`init-project`, `propagate`** | list pre-approved, rest asks | `Bash` **unrestricted** |

- **Subagents in Claude Code**: `tools` is all or nothing, so a bash allow-list
  cannot be expressed there. Each subagent carries an instruction in its body
  instead.
- **Commands in Claude Code**: `allowed-tools` pre-approves the listed patterns
  for the turn that runs the command; it removes nothing, so any other command
  falls to the permission settings — usually a prompt.
- **Commands in opencode**: a command takes the permissions of the agent it
  names (`agent: build`); it declares none of its own.
- **Beyond the shell, the two match**: the subagent gets only what its source
  lists — read, search, its commands and Context7 — and nothing else: no web, no
  other MCP server, no image generation. In opencode that takes **V2**: on V1
  the subagent runs unrestricted.

Anything that changes `lib/dialects.mjs` or the frontmatter of `agents/` and
`commands/` can move this table — check it again.

## Official documentation of the two tools

For whoever maintains this harness: `dialects.mjs` and the agents follow what
each tool accepts, and these pages are where that is stated. They are not
shipped to projects, and **nothing checks these URLs** — a dead one stays dead
until someone follows it.

The harness is written with these pages in hand, and audited with Claude Code's
`/doctor prompt-audit` (last run: 2026-12-23). It is not affiliated with or
endorsed by Anthropic.

### Claude Code

| Topic                                       | URL                                                                                                |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Index (llms.txt)                            | <https://code.claude.com/docs/llms.txt>                                                            |
| Memory (`CLAUDE.md`, `AGENTS.md`)           | <https://code.claude.com/docs/en/memory>                                                           |
| Best practices                              | <https://code.claude.com/docs/en/best-practices>                                                   |
| Skills                                      | <https://code.claude.com/docs/en/skills>                                                           |
| Sub-agents                                  | <https://code.claude.com/docs/en/sub-agents>                                                       |
| Skills and commands (Agent SDK)             | <https://code.claude.com/docs/en/agent-sdk/skills>                                                 |
| Agent teams                                 | <https://code.claude.com/docs/en/agent-teams>                                                      |
| Prompt caching                              | <https://code.claude.com/docs/en/prompt-caching>                                                   |
| Prompting Claude Opus 5 (subagents, review) | <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5> |

### opencode (V2)

| Topic                      | URL                                      |
| -------------------------- | ---------------------------------------- |
| Index                      | <https://opencode.ai/docs/>              |
| Agents                     | <https://opencode.ai/docs/agents/>       |
| Skills                     | <https://opencode.ai/docs/skills/>       |
| Commands                   | <https://opencode.ai/docs/commands/>     |
| Instructions (`AGENTS.md`) | <https://opencode.ai/docs/instructions/> |
| Permissions                | <https://opencode.ai/docs/permissions/>  |
| MCP (Context7)             | <https://opencode.ai/docs/mcp-servers/>  |
| Plugins                    | <https://opencode.ai/docs/plugins/>      |
| General config             | <https://opencode.ai/docs/config/>       |
| Tools                      | <https://opencode.ai/docs/tools/>        |

## The leak guard

`pnpm run leaks` walks the repo for material that must never be published:
absolute developer paths and private repository names.

🔴 **The list of private names is not in this repo, by design.** This is the
public side; shipping that list here would publish the very thing the guard
defends. It is read from outside instead:

- `HARNESS_PRIVATE_NAMES=one,two pnpm run leaks`, or
- a git-ignored `.private-names` file, one name per line.

With neither, the guard still runs its pattern checks and **says out loud that
the name check was skipped**. A check that quietly does less than it claims is
worse than one that fails.

A line carrying `leak-guard:allow` is exempt. The marker is deliberately
greppable — `grep -rn 'leak-guard:allow'` lists every exemption — so a real leak
cannot be silenced quietly.

## Security, and the ASVS behind it

The `security` agent reviews by level. At **L1** it works from what its prompt
carries. At **L2/L3** it must cite versioned OWASP ASVS requirements, and it
takes them from the sheet this repo ships in
[`reference/security/`](./reference/security/asvs.md): a chapter map plus 17
indexes, one per chapter, generated from the official CSV. `sync-global` puts
the sheet where the agent reads it; if it is not there, the agent says so and
marks every finding as unversioned rather than inventing an id.

Keeping the sheet current is the job of `pnpm run asvs:age` and `asvs:check`,
which run monthly from
[`.github/workflows/asvs.yml`](./.github/workflows/asvs.yml); `asvs:update`
writes the new sheet and is run by hand. They are deliberately kept out of
`verify`: a check that time alone can turn red does not belong on someone else’s
pull request. How they decide, and why a newer OWASP version is reported but
never applied on its own, is in
[`reference/security/source/README.md`](./reference/security/source/README.md).

## Installing the agent CLIs

🔴 **Claude Code is required; opencode is optional.** `sync-global` always
writes the Claude Code files, and writes the opencode ones only where
`~/.config/opencode` already exists — or with `--opencode`, to set a machine up
before installing it.

Install Claude Code and opencode **standalone** (their own installers), never
with `npm i -g` under fnm or nvm: a global npm package is tied to the Node that
was active when it was installed, and gets duplicated per Node version —
_OpenCode cost two clean-ups and ~1.4 GB of copies that way_. The harness itself
has no such dependency: `sync-global` copies files, nothing more.
