# DECISIONS — pending a number

> **What it answers:** which decisions of the reduction work are written but not
> yet numbered. · **Who reads it:** whoever merges the reduction branches into
> `main`. · **How it is pruned:** at that merge each entry takes the next free
> number and moves to [`DECISIONS.md`](./DECISIONS.md), and this file is
> deleted.

Two branches write decisions at the same time, so a number taken on one can be
taken on the other. An entry here carries a name, not a number:
`ADR-pending:<slug>`. Wherever it is cited — another ADR, a code comment — the
citation uses that name and is updated when the number is given:
`git grep ADR-pending` finds them all.

---

## ADR-pending:pnpm-short-form — `foundations` no longer looks for `pnpm <script>` without `run`

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** The check that swept workflows and Markdown for the short form
  `pnpm <script>` is deleted from `lib/foundations.mjs`, with its tests, and
  `init-project` no longer reads those files for it. `foundations` runs ten
  checks instead of eleven. This revises ADR-018; ADR-012 — write
  `pnpm run verify`, never the short form — stands unchanged.
- **Reason:** What it prevented is real but narrow: the short form exits 0 on a
  missing script only on Windows, and only when the name collides with a `cmd`
  builtin; on the Linux runner it does not happen. The trap is already written
  where it is read, in `reference/traps.md`. Against that, it was nearly half
  the file — `git diff --stat` on its removal: 353 lines out across code and
  tests — and it was noisy, because any span between backticks counted as code.
  Measured 2026-12-06 by running it, as it stood on `main`, over the 23
  harnessed projects on the main PC: it warned in 15, with 164 lines, and each
  warning ran from 284 to 1,596 characters — the longest quoting two whole
  paragraphs of a project's `docs/DECISIONS.md`. Its loud tier, the names that
  can go green on Windows, held 22 of those lines: 18 sentences or comments, 3
  commands in fenced blocks, and 1 workflow step, on `ubuntu-latest`, where the
  short form does not bite.
- **Rejected:** keeping it only for workflows and the `scripts` of
  `package.json`, without reading prose (about 40 lines) — smaller, but still
  code watching a case that `traps.md` and ADR-012 already cover.

## ADR-pending:remove-flag — Taking the harness out is `--remove` on the two commands that put it in

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** `uninstall` is deleted. `propagate --remove` takes the layer 1
  block out of a project's `AGENTS.md`, with the same check on the real file
  that guards an update, and without the package-manager filter: a repo that
  moved to another manager can still be cleaned. `sync-global --dest D --remove`
  takes out the marked agents and commands of both tools, the `reference/` files
  this clone ships when the install seal is there, the seal last, and the
  folders left empty. Both are dry run by default. `AGENTS.md` and `CLAUDE.md`
  are never deleted. This revises ADR-019; what it promised stands.
- **Reason:** Measured 2026-12-06: `uninstall` was 840 lines of code and tests,
  and each of its parts already existed in the two commands — the removal of a
  block in `lib/marks.mjs`, the check outside the marks in `lib/propagate.mjs`,
  the managed folders and the marked files in `sync-global`. Its one piece of
  its own, naming the files seeded from a mould, had removed nothing since the
  `rules` family was retired (2026-09-17).
- **Rejected:** keeping a separate command as a thin wrapper over the two — a
  third entry point to document for no behaviour of its own.

## ADR-pending:english-marks-only — The marks are read in English only, `layer1` the one family, and `marks-guard` goes

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** `lib/marks.mjs` reads one family, `layer1`, with `start` and
  `end`. The Spanish keys (`capa1`, `capa2`), the `inicio`/`fin` delimiters, the
  `layer2` family and the list of retired families (`rules`/`reglas`,
  `repairs`/`reparaciones`) are no longer read. `propagate` and `init-project`
  lose the pass that removed a `layer2` block and the note that reported a
  migration from Spanish. `marks-guard` is deleted, with its test, its script
  and its link in `verify`. This revises ADR-014 — the grammar stays, one
  language instead of two — and item 3 of ADR-031.
- **Reason:** Measured 2026-12-06 over the 18 harnessed projects and this repo:
  no Spanish key outside this repo's test fixtures, and `layer2` only in this
  repo's own `AGENTS.md`, taken out by hand. The retired marks still in 14 files
  of 8 projects (`reglas:inicio`, `reparaciones:inicio/fin`) were already inert
  to `propagate`; they stay as plain text, which the owner may delete. Both of
  the guard's questions — a family nobody manages, marks left in the old
  language — are closed by the same measurement, and it fell over on a broken
  symlink inside a Flutter project. A dry `propagate` over every project gave
  the same output before and after, and the one file it updates came out byte
  for byte the same.
- **Lost:** a file that still carried `capa1:inicio` would no longer be seen as
  harnessed, and `propagate` would graft a second layer 1 above it. Measured:
  none exists.
- **Rejected:** keeping the Spanish reader "just in case" — code that reads a
  format nobody writes, with tests to keep it alive; keeping only the half of
  `marks-guard` that looks for invented families — in this repo only `AGENTS.md`
  and the test fixtures carry marks.

## ADR-pending:no-temperature — The agents no longer carry `temperature`

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** The `temperature` field is deleted from the four agents, and
  `lib/dialects.mjs` no longer writes it under `request.body` for opencode nor
  warns that it is not applied. This revises ADR-039 on that point only; the
  allow-list, Context7 and V2-only stand.
- **Reason:** Neither tool applies it. Claude Code's subagent frontmatter has 19
  fields and `temperature` is not one; a field it does not recognise is ignored
  without an error (<https://code.claude.com/docs/en/sub-agents>, read
  2026-12-06). opencode V2 stores `request` but does not send it: read in its
  source at 2.2.5 and 2.2.7, and again at the `v2.4.5` tag on 2026-12-06, where
  `config/plugin/agent.ts` stores it and `session/model-request.ts` reads only
  `agent.system`. The field tuned nothing, and its warning took 4 of the 9 lines
  of «What does not travel» on every install that writes opencode.

## ADR-pending:no-permission-notice — `sync-global` no longer checks opencode's permission for `reference/`

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** `opencodePermission` is deleted from `bin/sync-global.mjs`, with
  its V1 and V2 branches and its tests. The installer no longer reads the
  `external_directory` rules of `opencode.json`. It still never writes tool
  configuration, and the four subagents keep their own rule for
  `~/.claude/reference/` (ADR-039). This revises ADR-021 and ADR-026 on the
  warning only.
- **Reason:** The V1 branches advised on a format this harness stopped writing
  with ADR-039. In V2, with no rule for it, `external_directory` is allowed, so
  the notice could only fire when the owner had put an `ask` or a `deny` on top
  of it — a choice of theirs. The failure it prevented is loud, not silent: a
  command running as `build` stops to ask, and a subagent without the sheet says
  so in its header. Against that, it was about 100 lines of code and 180 of
  tests, and on the main PC it never fired.

## ADR-pending:no-context7-notice — `sync-global` no longer checks that Context7 is configured

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** `context7Notice` and `opencodeServers` are deleted from
  `bin/sync-global.mjs`, with their tests, and the installer no longer reads
  `~/.claude.json`. This revises ADR-027 on the install-time warning only —
  Context7 is still the MCP every project uses, and rule 17 still has the agent
  say so when it does not answer — and ADR-021, whose installer read that file.
- **Reason:** It checked at install time what rule 17 already demands at run
  time, where the failure shows. On the main PC the notice never fired. Not
  opening `~/.claude.json` also takes away a read of a file whose entries may
  carry an API key.

## ADR-pending:no-areas-question — `/init-project` no longer asks for the `Areas:` list; `security` proposes it whole

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** `/init-project` asks three questions at most: what the project
  has (login or accounts · personal data or money · its own backend · none of
  these), whether a leak could seriously harm third parties or an external
  obligation applies — only when the first answer was not "none of these" —
  whether anything planned would change the answers, with a "No" option, and
  where an AI gets the code wrong, with a "Not yet" option. It no longer asks
  where each sensitive area lives. With no `Areas:` in `## Security`, the
  `security` agent proposes the whole list for the project under "Areas to add",
  ready to paste. This revises ADR-022 on who writes the list first; the list
  itself, its place in `## Security` and what the agent does with it stand.
- **Reason:** The areas question was the heaviest of the five — the agent
  proposed paths and the owner corrected them — and `security` already deduced
  the areas from the code when the list was missing. Measured 2026-12-06 over
  the 17 harnessed projects: the 9 at L2 or L3 all carry an `Areas:` list and
  the 3 at L1 carry none, so no existing project loses anything. A project with
  no accounts, data or backend now answers in three, and cannot reach L3.
- **Lost:** the owner's correction of the list on day one. It comes back with
  the first `security` report, which the owner reads before pasting.
- **Rejected:** keeping the question at L2 and L3 only — the agent does the same
  reading the question did, at the moment the list is first needed.

## ADR-pending:environment-node-only — «The environment» applies only to a repo with Node code

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** Layer 1 opens `## The environment` with one line: the section
  applies only to a repo with Node code — a `package.json` at the root or in a
  subproject — and without one it does not apply and needs no declared
  exception. The rules keep their numbers. This revises ADR-030 on where "pnpm
  only" reaches: it still binds every Node repo, and it no longer reaches a repo
  that has no Node code.
- **Reason:** `servesRepo` scaffolds a repo that declares no manager, on the
  reading that nothing has been chosen yet. That holds for an empty repo, not
  for one in Python, which received rules 9–11 and had to declare three
  exceptions to rules about a toolchain it does not use. `foundations` already
  draws the same line — measured 2026-12-06 on a clone of that Python repo: "8
  do not apply", and only `.gitattributes` asked for.
- **Lost:** nothing in code. A repo whose Node code lives in a subproject on
  another manager still receives "pnpm, never npm"; the condition is the
  `package.json`, not the manager.
- **Rejected:** "a `package.json` at the root" as the condition — it misses the
  repos whose Node code lives only in subfolders: of the three harnessed repos
  without a root `package.json`, measured 2026-12-06, one keeps it in `backend/`
  and `frontend/`, and another in a git-ignored subfolder; making `servesRepo`
  refuse repos without Node — layer 1 has fifteen rules that hold for any repo.

## ADR-pending:skills-autoskills-only — Rule 16 reminds the developer to run `npx autoskills`, and no longer asks for the lock

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** Layer 1 rule 16 says that the developer — not the agent — runs
  `npx autoskills` in the project, when the harness is set up and on each
  machine, and that `.claude/` and `.agents/` stay git-ignored. The harness no
  longer says anything about `skills-lock.json`: rule 16 drops it,
  `init-project` no longer warns when a `.gitignore` hides it, and its gitignore
  guide drops the section. Step 6 of `/init-project` stays, shorter, as the
  reminder. This revises ADR-005 whole, and the sentence of ADR-008 that has the
  lock committed; the rest of ADR-008 stands, the git-ignored folders included.
- **Reason:** What matters is that autoskills is run. The lock is written by
  autoskills and git versions it by default, so a rule saying "it is committed"
  repeats what already happens; and if someone ignores it, the worst case is
  another machine with other skills — nothing breaks. Nor does the lock rebuild
  anything: autoskills reads it to mark which skills it manages, and its
  documentation, read through Context7 on 2026-12-06, shows no command that
  installs from it. The folders are another matter: Claude Code's documentation
  says to commit most of `.claude/`, so an agent following it would version
  them, while here agents and commands are global and a project's `.claude/` and
  `.agents/` hold only generated skills and personal files. Measured 2026-12-06
  over the 16 harnessed projects: no shareable file in any `.claude/`, and one
  project versioning 19 files under `.agents/`. The rule's old install path was
  also wrong: autoskills installs into `.agents/skills/` and only links from
  `.claude/skills/`.
- **Lost:** the warning that caught a lock hidden by `.gitignore` before
  autoskills ran.
- **Rejected:** dropping the folders line with the lock — Claude Code's
  documentation points the other way, so the line is exactly what an agent would
  get wrong without it.
