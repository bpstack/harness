# DECISIONS — why things are the way they are

> **What it answers:** why it is like this. · **Who reads it:** whoever doubts a
> decision, deliberately — not every session. · **How it is pruned:** it is not.

> **Appended, never rewritten.** A decision that changes **is not edited**: a
> new one is written that revises it, and the old one is marked with a pointer
> to it. Knowing something was decided, and why it changed, is worth more than
> the final version alone.
>
> The **why** lives here; the current state lives in `SESSION.md`, if the
> project has one. 🔴 **Deliberately not linked:** that file is **not created
> with this one** — it is offered separately and the project may not want it —
> so a link would be born broken.

---

## ADR-001 — Layer 1 is a minimal, verifiable, numbered list

- **Status:** ✅ accepted
- **Date:** 2026-08-04
- **Decision:** The harness's layer 1 is a numbered list of invariant rules, not
  a table and not a checklist. A rule enters only if it answers three questions:
  is it true and does it bring its evidence? Would an agent get this wrong
  without the line? And does the harness not already write the file the rule
  asks for? A rule that a file makes unnecessary does not qualify. Rules cite
  both number and text; numbers shift when rules leave, the text survives.
  Cross-cutting invariants — such as "done means verified by CI" — live in layer
  1; stack-specific details live in layer 2 modules. A rule that delegates to
  another place is checked against that place. The layer is edited down, not
  grown: `layer1.md` carries **18 rules**.
- **Reason:** Layer 1 is copied into every project. Every line there competes
  for context window and attention. A bloated layer 1 is ignored; an exhaustive
  one is worse than a short one because it hides what matters. Tables break
  formatting for long sentences. Rules that only describe the template duplicate
  its structure. Rules without evidence are opinions. Rules that delegate
  without checking their destination become false promises.
- **Rejected:** tables for rules; copying template structure into layer 1;
  growing layer 1 indefinitely; rules that state data visible in the repo;
  stack-specific CI details in layer 1; claiming "done" without CI.

## ADR-002 — Sensitive data is neither read without permission nor committed

- **Status:** ✅ accepted
- **Date:** 2026-08-04
- **Decision:** `.env` files, credentials, keys and real data dumps are not read
  without explicit permission, and they are never committed. Only `.env.example`
  — a template with no secrets — travels in the repository.
- **Reason:** What an AI reads enters the conversation and from there can leave
  the machine. A credential committed is a credential published. Permission to
  read real data is a human decision, not a default, and the safe file to share
  is the example.
- **Rejected:** reading `.env` to "understand the configuration"; committing
  dumps for debugging; treating credentials as just another source file.

## ADR-003 — Continuity documents: state and reasoning live in `docs/`, not in a single memory file

- **Status:** ✅ accepted
- **Date:** 2026-08-04
- **Decision:** A harnessed project keeps volatile state in `docs/SESSION.md`,
  written when a task closes and overwritten each time. Reasoning lives in
  `docs/DECISIONS.md`, append-only, with old decisions marked rather than
  deleted. A single `memory.md` or a `memory/` folder is not used. `SESSION.md`
  warns when it grows too large, but the warning is a trigger to review, not a
  hard limit.
- **Reason:** Measured on existing projects, the file that tried to do both
  state and reasoning either swelled to hundreds of lines or was abandoned at
  three lines. Separating them lets each file do one job: one is overwritten
  because git keeps the history, the other accumulates because the reasoning is
  part of the record. A hard size limit on `SESSION.md` was tried and failed;
  the useful part was the act of looking, not the number.
- **Rejected:** a single `memory.md`; a `memory/` folder; hard size limits on
  `SESSION.md`.

## ADR-004 — Subagents stay global

- **Status:** ✅ accepted
- **Date:** 2026-08-04
- **Decision:** The harness's subagents (`architect`, `reviewer`, `security`,
  `tester`) are generic roles, not project-specific staff. They are deployed by
  `sync:global` to the user's global configuration directories (`~/.claude/`,
  `~/.config/opencode/agents/`), never copied into individual repositories. Each
  project may point to them, but it does not own or edit them.
- **Reason:** Roles are shared patterns; copying them per repo guarantees drift
  and multi-machine rot. A single global source, versioned with the harness, is
  the only place a fix or a new role has to land. Project-specific behaviour
  belongs in `AGENTS.md`, not in a private copy of an agent.
- **Rejected:** per-project agent files; editing global agents inside a repo;
  duplicating the same reviewer across repositories.

## ADR-005 — `skills-lock.json` belongs to one project

- **Status:** ✅ accepted
- **Revised by:** ADR-049 — the harness no longer says anything about the lock.
- **Date:** 2026-08-04
- **Decision:** Each harnessed project keeps its own `skills-lock.json`. It is
  not shared with other repositories, not moved to a global location and not
  treated as a reusable asset.
- **Reason:** The file records the exact SHA-256 hashes of the skills installed
  in that repository. Sharing it between projects would make the hash list a lie
  the moment the projects diverge. Global skills are fine for generic agents;
  project-specific locks are fine for reproducible project state.
- **Rejected:** a global `skills-lock.json`; copying the lock between repos;
  ignoring it from version control.

## ADR-006 — Size limits are signals, not hard caps

- **Status:** ✅ accepted
- **Date:** 2026-08-04
- **Decision:** Layer 1 has no fixed size cap: a new rule must still justify
  replacing an old one. The full `AGENTS.md` has no enforced maximum either.
  `docs/SESSION.md` at **200 lines** is a signal to check for redundancy, not a
  prohibition.
- **Reason:** Hard caps are either ignored or gamed. A 110-line limit on layer 1
  in particular would silently allow the rest of `AGENTS.md` to bloat. Editorial
  discipline — every rule earns its place, every long file is flagged — works
  better than a number that passes or fails a build.
- **Rejected:** a 110-line cap for layer 1; a 500-line cap for the full
  `AGENTS.md`; treating line counts as CI failures.

## ADR-007 — Commit messages are conventional, in English, and carry only changes and reasons

- **Status:** ✅ accepted
- **Date:** 2026-08-05
- **Decision:** Commit messages are written in **English** and follow
  **Conventional Commits**: `type(scope): summary`, with `!` for a breaking
  change. The body carries **only** the list of changes and the reason for each
  one. The types are the standard eleven: `feat`, `fix`, `docs`, `style`,
  `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Reason:** English is the language of identifiers and tooling; mixing Spanish
  commits with English code creates a bilingual history that is harder to scan.
  Conventional Commits is already understood by release tools and changelog
  generators, and limiting the body to changes and reasons keeps history
  readable without inventing a custom format.
- **Rejected:** Spanish commit messages; a custom `[Intent]` format; bodies that
  explain how the change was made instead of why.

## ADR-008 — Version what travels, and measure before writing numbers

- **Status:** ✅ accepted
- **Revised by:** ADR-049 — the sentence that has `skills-lock.json` committed
  no longer holds; the rest of this decision stands.
- **Date:** 2026-08-05
- **Decision:** In a harnessed project, `skills-lock.json` is committed because
  it is the only file that makes three machines rebuild the same skills.
  `.claude/` and `.agents/` are git-ignored and rebuilt like `node_modules`. The
  harness itself is versioned through `package.json`, the install seal and git.
  Any number written in documentation — line counts, commit sizes, park-wide
  counts — must come from a command (`wc -l`, `git show --numstat`, a sweep
  script), not from memory, and must declare its scope so it can be reproduced.
- **Reason:** If a file does not travel, it does not exist on another machine.
  Committing regenerated directories creates duplicates and drift; committing
  the lock does not. And a number in prose looks verified simply because it is a
  number: the only way to keep it honest is to generate it with a tool every
  time.
- **Rejected:** versioning `.claude/` and `.agents/`; writing "several" or
  "most" instead of counts; quoting figures without saying which command
  produced them.

## ADR-009 — CI and `verify` are the same contract

- **Status:** ✅ accepted
- **Revised by:** ADR-033 — a second workflow runs the checks that time alone
  can redden. The CI workflow still invokes `verify` and nothing else.
- **Date:** 2026-08-08
- **Decision:** The CI workflow invokes **`pnpm run verify` and nothing else**.
  What `verify` contains lives in `package.json`, so adding a check never edits
  the CI file. Every check that must be green enters `verify`, is run **before
  it is added**, and any check that is red is either fixed first or declared as
  a written exception with its reason. Time is not a reason to leave a check
  out.
- **Reason:** Two lists of the same thing in two files drift apart — that is how
  tests stop running in CI. A CI that is red from day one is ignored from day
  one, so every new check must be proven green locally before it protects the
  repo. A written exception is the only way to tell "not yet fixed" from
  "forgotten".
- **Rejected:** enumerating checks in the CI workflow; adding a check to
  `verify` without running it first; leaving `build` or other slow checks out of
  `verify` to save time.

## ADR-010 — The harness protects itself: no self-run, no private anecdotes in shipped artefacts

- **Status:** ✅ accepted
- **Date:** 2026-08-09
- **Decision:** `init-project` and `propagate` refuse to run on the harness's
  own source. They detect the source repo by comparing the resolved path, not by
  inspecting contents, so the guard works on all three operating systems.
  Anything the harness copies into another repo — templates, layer 1, reference
  — carries only the mechanism the reader needs; stories about how the rule was
  discovered, and names of private repos, stay in the private planning record.
- **Reason:** A script that can injure its own source turns a mistaken
  invocation into a silent self-sync loop. Path comparison fails across Windows
  case differences and Unix symlinks, so the guard must ask the filesystem. And
  a CVE from another project or an instruction like "when copying this, check…"
  is useless or harmful in the destination: the reader is no longer copying, and
  the private repo may be renamed or deleted.
- **Rejected:** comparing resolved paths; allowing the script to run on its
  source with a warning; copying anecdotes and private repo names into public
  artefacts.

## ADR-011 — Traps and lessons travel with the harness

- **Status:** ✅ accepted
- **Date:** 2026-08-10
- **Decision:** The harness ships `reference/traps.md` with failures the project
  has already paid for, each one naming the symptom, the cause and the remedy. A
  trap is only kept if it names its remedy; a failure without a fix is noise.
  The private census of which projects hit which trap stays outside the public
  harness; what travels is the pattern and how to check it.
- **Reason:** Agents repeat the same expensive mistakes because they do not
  inherit project memory. A trap that says both what can go wrong and how to
  verify the fix turns a private lesson into a reusable guard. The census of
  where it happened is private data; the pattern belongs to every project.
- **Rejected:** keeping traps without remedies; publishing the per-project
  census; relying on agents to remember past sessions.

## ADR-012 — The canonical command is `pnpm run verify`

- **Status:** ✅ accepted
- **Date:** 2026-08-12
- **Decision:** Documentation and CI use **`pnpm run verify`**, never the short
  form `pnpm verify`. The script in `package.json` is the single source of truth
  for what runs in CI and locally.
- **Reason:** The short form can silently behave differently across platforms or
  pnpm versions — on Windows it once produced a false green by resolving to
  something other than the `verify` script. `pnpm run verify` is unambiguous: it
  always runs the script declared in `package.json`.
- **Rejected:** relying on `pnpm verify` in docs, scripts or CI.

## ADR-013 — One repo, one harness, at the root

- **Status:** ✅ accepted
- **Date:** 2026-08-16
- **Decision:** A repository receives **one** harness, at its **root**. Layer 2
  declares the union of whatever stacks the detector finds, but no harness files
  live in subfolders. What the root cannot declare — different Node majors for
  different folders, separate `verify` scripts per folder — is declared as an
  exception in layer 2 and written by a person, not inferred by a mechanism.
- **Reason:** The detector already scans the root and two levels down, and the
  layer-2 mark already admits several stack modules. The alternative — one
  harness per folder — would duplicate the layer 1 in every subproject and
  create nested `CLAUDE.md` files that Claude Code loads on demand and does not
  reinject after `/compact`, so the harness silently disappears mid-session. The
  root harness is the one that survives.
- **Rejected:** one harness per project folder; making `propagate` walk
  subdirectories; using `.claude/rules` with `paths:`.

## ADR-014 — Mark grammar: one block per family, two languages, and rejection of ambiguity

- **Status:** ✅ accepted
- **Revised by:** ADR-043 — only the English `layer1` marks are read now; the
  grammar, one block per family and refusing what does not pair, stands.
- **Date:** 2026-08-29
- **Decision:** A harnessed file may contain at most **one block per mark
  family**. The parser recognises both the old Spanish keys (`capa1`, `capa2`)
  and the new English ones (`layer1`, `layer2`), but it always writes English. A
  file whose marks do not pair, or that contains two blocks of the same family,
  is **refused** — nothing is written and the exit is non-zero. The retired
  `rules`/`reglas` and `repairs`/`reparaciones` families are not taught to the
  scanner as single-comment blocks because those blocks were never updated by
  any command. A grafted block is separated from the project prose by exactly
  one blank line.
- **Reason:** The marks are the only boundary between harness-owned and
  project-owned text. If the parser reads them in more than one way it can
  silently replace project prose, as happened when an unclosed opener paired
  with a later injected closer. Two blocks of the same family leave the file
  with two contradictory versions of the same layer. Refusing keeps the damage
  where a human can see it, and the English-only write avoids carrying the
  private repo's name inside every public mark.
- **Rejected:** guessing where a missing closer belongs; updating both blocks of
  a duplicated family; teaching the scanner the single-comment `rules` form;
  leaving bilingual marks in newly written files.

## ADR-015 — A command earns its place or is removed

- **Status:** ✅ accepted
- **Date:** 2026-08-06
- **Decision:** A command exists only if it does something that a rule plus a
  sentence cannot. The three valid reasons are: it restricts permissions (a
  read-only subagent), it imposes an order that would be forgotten (tests before
  committing), or it fixes an output format that makes two runs comparable.
  Commands that merely apply a rule already loaded in every session are removed.
  The harness started with eleven commands and was reduced to **six**:
  `before-commit`, `commit-all`, `find-dead-code`, `init-project`, `propagate`,
  and `write-docs`.
- **Reason:** The stronger layer 1 is, the fewer commands are needed. Every
  command is generated in two dialects, so each surplus is paid twice. A command
  nobody invokes because it is faster to ask for the same thing in prose is dead
  weight that also drifts out of sync with the rules.
- **Rejected:** keeping commands "just in case"; replacing rules with commands;
  growing the command set as the rule set grows.

## ADR-016 — No base skills list in layer 1

- **Status:** ✅ accepted
- **Date:** 2026-09-05
- **Decision:** Layer 1 does not include a default list of skills. When a
  project starts, the owner runs `npx autoskills --dry-run` in their own
  terminal, reviews the proposals, and decides what to install. The harness
  ships no skill catalogue of its own.
- **Reason:** Skills that are genuinely stack-independent and stable already
  live at the global level and are distributed by `sync-global`. A per-project
  list would either be empty or would invent cross-cutting recommendations
  without evidence. The filter is human because the detector gets the language
  right and the role wrong.
- **Rejected:** shipping a default skill list; formalising an empty list to
  declare a blind spot; installing skills automatically during `init-project`.

## ADR-017 — Commands are tested by their effects, and `propagate` exists as a command

- **Status:** ✅ accepted
- **Date:** 2026-09-05
- **Decision:** A harness command is not executed in tests to prove it works;
  what is tested is **what it leaves written**. Each deterministic effect has
  its own test — link checker for links, marks guard for marks, format check for
  formatting, ASVS tests for the generated indexes. The only thing tied directly
  to a command is the ADR template shape that `/write-docs` dictates. The
  `/propagate` command exists because a graft with no owner would leave layer 1
  unmanaged; it is the counterpart to `/init-project` for files that already
  exist.
- **Reason:** Commands mix measurable text with judgement. Testing the judgement
  would measure something else and call it obedience. Testing only the effects
  keeps the tests deterministic and keeps the command's prose free to explain
  without becoming a specification. `/propagate` closes the loop: layer 1 must
  be updatable without re-running the full `init-project` flow.
- **Rejected:** running commands inside `verify` and inspecting their output; a
  general framework for command verification; testing command prompts as if they
  were scripts; leaving grafted layer 1 without a dedicated command.

## ADR-018 — `init-project` reports and offers the foundations a project is missing

- **Status:** ✅ accepted
- **Revised by:** ADR-041 — the `pnpm <script>` without `run` check, added to
  these foundations later, left them; ADR-012 and `reference/traps.md` keep the
  warning.
- **Date:** 2026-09-07
- **Decision:** When harnessing a project, `init-project` checks whether the
  repo has the basics layer 1 demands and reports what is missing. The checks
  are: `.gitattributes`, a pinned Node version (`.nvmrc` or a non-range
  `engines.node`), a pinned package manager (`packageManager`), a `verify`
  script built from real candidates, a CI workflow that invokes `verify`, and no
  unchecked `.env` that CI will lack. The command then **offers** to add what is
  missing — `.gitattributes` and the CI mould can be written directly; `.nvmrc`
  and `packageManager` are asked; `verify` is only proposed as a set of
  candidates to run, never written blindly. Nothing is installed without the
  owner's say-so in that exchange; what is not authorised goes to
  `docs/SESSION.md`.
- **Reason:** The harness was handing out rules and never saying when a repo did
  not meet them. A `verify` born red is ignored from day one, and a CI written
  before the version and package manager are pinned is red on arrival. Offering
  the fixes one block at a time, with the cost of each visible, turns the report
  into action without removing the owner's decision.
- **Rejected:** only reporting and leaving the owner to remember; writing
  foundations silently; proposing a `verify` script without running the
  candidates first; deducing `.nvmrc` from `engines.node` or vice versa.

## ADR-019 — The harness is reversible: `uninstall` removes only what it put there

- **Status:** ✅ accepted
- **Revised by:** ADR-042 — the command is gone; removal is `--remove` on
  `propagate` and `sync-global`. Reversibility and its limits stand.
- **Date:** 2026-09-07
- **Decision:** The harness ships an `uninstall` command with two scopes. For a
  project, it removes the harness blocks from `AGENTS.md` and any mould file
  that carries a block, but it **never deletes the file itself** and it deletes
  `CLAUDE.md` only when it is the bare pointer the harness wrote. For a global
  deployment, `--global --dest <folder>` removes exactly the files tracked by
  the install seal and nothing else. The command is dry-run by default and lists
  what would disappear.
- **Reason:** Installing something you do not know how to remove turns a trial
  into a commitment. The marks make removal simple: `outside()` already proves
  that `propagate` never touches anything beyond them. Without a record of what
  was deployed, the global uninstaller cannot tell ours from someone else's, so
  it refuses to act.
- **Rejected:** removing whole files by default; classifying remaining files as
  "skeleton" vs "owned"; deleting without a dry-run first.

## ADR-020 — Two layers: the harness writes layer 1, the project owns layer 2

- **Status:** ✅ accepted
- **Date:** 2026-09-14
- **Decision:** A harnessed file has exactly two layers:
  - **Layer 1** — inside the harness marks, written and updated by the harness.
  - **Layer 2** — everything outside the marks, owned by the project. The
    harness writes layer 1 at the top of the file so rules are read before the
    prose they govern. When a file already exists, everything outside the marks
    stays byte-for-byte identical. The generator never writes layer 2; an agent
    may propose layer-2 sections, but only with the owner's approval.
- **Reason:** The mark is the only reliable boundary between harness-owned and
  project-owned text. Anything the harness writes outside its marks becomes
  project text the moment it is written and is never touched again. Keeping the
  boundary physical prevents the harness from silently overwriting project
  prose.
- **Rejected:** three layers; a layer 2 of stack-specific rules written by the
  harness; scaffolding or placeholder sections in new files; writing layer 2
  automatically.

## ADR-021 — The installer deploys `reference/` whole and never writes tool configuration

- **Status:** ✅ accepted
- **Revised by:** ADR-039 — the subagents reach `reference/` through a rule in
  their own frontmatter; the installer's warning now covers the commands, which
  still depend on `opencode.json`.
- **Revised by:** ADR-045 — the installer no longer checks opencode's
  `external_directory` rule. It still never writes tool configuration.
- **Revised by:** ADR-046 — the installer no longer reads `~/.claude.json`; of
  the tool configs it reads only `opencode.json`, for `instructions`.
- **Date:** 2026-09-15
- **Decision:** The global installer writes only into the folders it creates:
  `~/.claude/{agents,commands,reference}` and
  `~/.config/opencode/{agents,commands}`. It never writes tool configuration
  files such as `~/.claude.json`, `~/.claude/settings.json` or
  `~/.config/opencode/opencode.json`; it reads them and reports what is missing.
  `reference/` is deployed whole, byte for byte, including CSVs and PDFs, to a
  single copy at `~/.claude/reference/`. The installer warns when opencode
  cannot read that path because `permission.external_directory` is missing.
- **Reason:** Tool configuration files contain personal settings and
  permissions; merging into them is the most dangerous operation the installer
  could do, so it is avoided entirely. `reference/` needs to be complete and
  identical on every machine because prompts cite paths inside it; splitting or
  filtering it would force the dialect converter to rewrite paths inside prompt
  bodies and would silently drop files such as CSVs and PDFs.
- **Rejected:** writing or merging tool settings; deploying two copies of
  `reference/`; filtering `reference/` by extension; using a third neutral
  folder or symlinks.

## ADR-022 — ASVS security level, area mapping and age checks

- **Status:** ✅ accepted
- **Revised by:** ADR-047 — `/init-project` no longer asks for the `Areas:`
  list; `security` proposes it whole when it is missing. The list and its use
  stand.
- **Date:** 2026-09-16
- **Decision:** The harness ships an OWASP ASVS index in `reference/security/`
  and a `security` agent that uses it. A harnessed project declares its ASVS
  level and re-estimate trigger in its `## Security` section; if none is
  declared, the agent derives the level from three signals (accounts,
  money/personal data, own backend). The same section may declare an `Areas:`
  list mapping project paths to ASVS chapters; paths not in the list are read,
  deduced and proposed for addition. The harness itself runs `asvs-age` in
  `verify`, which cuts after 180 days by reading the stamped date in
  `reference/security/source/README.md`. The `asvs-update` command is manual and
  never automatically bumps the OWASP tag. `pnpm audit` belongs in a
  `before-commit` step, not in `verify`, because it fails on upstream CVEs the
  project cannot fix.
- **Reason:** A security review needs a depth dial that is set before the review
  starts, otherwise the agent either misses risks or wastes time on irrelevant
  chapters. The level and area list live in project-owned layer 2 because only
  the project knows its threat model. The age check lives in the harness repo,
  not in every project, because the harness maintains the ASVS sheet; a project
  cannot fix a stale standard. `pnpm audit` is useful at commit time but
  blocking `verify` with fresh transitive CVEs trains developers to skip the
  whole verification pipeline.
- **Rejected:** inferring the level and areas from scratch on every review;
  running `asvs-update` automatically in `verify`; shipping `asvs-age` to every
  harnessed project; putting `pnpm audit` in `verify`.

## ADR-023 — `CLAUDE.md` is a pointer by its `@AGENTS.md` line

- **Status:** ✅ accepted
- **Revised by:** ADR-035 — the decision stands, its reason was too broad.
  Claude Code now reads `AGENTS.md` on its own; what makes the import necessary
  is the `CLAUDE.md` this harness writes.
- **Date:** 2026-09-17
- **Decision:** A `CLAUDE.md` is a pointer when it contains the line
  `@AGENTS.md`. Content that is specific to Claude Code may stay below that
  line; content that duplicates rules from `AGENTS.md` must be migrated. The two
  problems are never mixed: a missing import is fixed with one line; rules
  inside `CLAUDE.md` are a migration that the owner approves.
- **Reason:** `CLAUDE.md` is read only by Claude Code; `AGENTS.md` is the
  standard every tool reads. Without the `@AGENTS.md` line, `AGENTS.md` is
  invisible to the session. With it, Claude Code-specific notes below do not
  harm anyone.
- **Rejected:** requiring `CLAUDE.md` to hold exactly one line; treating a
  missing import and rules inside `CLAUDE.md` as the same problem.

## ADR-024 — Deployment files carry a `generated-by` mark in the body, and deletion is decided by that mark

- **Status:** ✅ accepted
- **Date:** 2026-09-17
- **Decision:** Every file this harness deploys carries the mark
  `<!-- generated-by: harness -->` **in the body**, just below the frontmatter.
  A managed file is deleted only if it carries the mark and no longer exists in
  the source; a file without the mark is someone else's and is left alone.
  `reference/` is never pruned because it contains non-Markdown files that
  cannot carry the mark.
- **Reason:** The mark answers _«did this harness put this file here?»_ inside
  the file itself, so the answer survives outside registries or manifests.
  Putting it in the frontmatter would make opencode forward unknown keys to the
  model provider; putting it in the body keeps the two dialect bodies identical
  and keeps the deletion rule simple.
- **Rejected:** keeping the mark in the frontmatter; relying on an external
  manifest to decide what to delete; never deleting and leaving retired commands
  alive on every machine.

## ADR-025 — Scripts are not installed on the machine: the install seal points to the clone and `--check` detects drift

- **Status:** ✅ accepted
- **Date:** 2026-09-17
- **Decision:** The harness does not install executable scripts on the machine.
  The global installer writes agents, commands, templates and reference, and
  stores an install seal at `~/.claude/harness/install.json` that records the
  version, install time, enabled tools and clone path. The `/init-project` and
  `/propagate` commands read that seal to find the scripts in the clone. A
  separate `--check` compares the deployed copy against the source and fails if
  they drift; when run without `--dest` it checks the current machine's home.
- **Reason:** `scripts/` changes often; a copy installed on the machine is one
  more thing to keep in sync and one more place for an old version to keep
  running. The clone already has to exist, so pointing to it costs nothing and
  avoids the copy. Drift between source and deployed copy is dangerous because
  the tests read the source while the tool reads the copy; checking it on demand
  keeps `verify` free of network or machine-specific concerns.
- **Rejected:** installing `scripts/` to `~/.claude/`; installing only a subset
  of scripts; keeping a separate `~/.harness-sync.json` file; relying on the
  seal alone to detect hand-edited deployed files.

## ADR-026 — The harness supports both Claude Code and opencode, with their differences declared

- **Status:** ✅ accepted
- **Revised by:** ADR-039 — in opencode the subagents are an allow-list of
  everything, not only of the shell, and each carries its own rule for
  `reference/`. Opencode V1 is no longer written.
- **Revised by:** ADR-045 — the installer no longer warns about the `reference/`
  rule: in V2, with no rule, it is allowed, and where the owner blocks it the
  failure is loud — a command running as `build` stops to ask.
- **Date:** 2026-09-17
- **Decision:** The harness serves **both Claude Code and opencode**; it does
  not choose one. Commands are generated in two dialects from one source so the
  body stays byte-for-byte identical and only the frontmatter differs. The
  harness declares where the two tools do **not** offer the same guarantees:
  - In Claude Code, the `bash-allow` list of write commands is translated into
    scoped `Bash(...)` entries in `allowed-tools`; in opencode the same list is
    preserved natively.
  - In Claude Code, subagents receive `Bash` without command-level restrictions
    because that tool removes the whole tool when any pattern is denied; this is
    declared in each agent's body.
  - In opencode, the write commands `/init-project` and `/propagate` inherit the
    permissions of the `build` agent; this asymmetry is declared rather than
    hidden.
  - `reference/` lives only in `~/.claude/reference/`; opencode reaches it
    through `permission.external_directory`, and the installer warns when that
    rule is missing.
- **Reason:** Both tools are in real use; picking one would force redoing work
  when switching back. A shared source with dialect-aware generation costs less
  than maintaining two copies. Where the permission models differ, the harness
  writes the guarantee explicitly instead of pretending the tools are identical.
- **Rejected:** choosing only one tool; duplicating source files per tool;
  hiding the permission differences; adding a dedicated opencode agent just to
  scope the two write commands.

## ADR-027 — Official docs and MCPs are consulted, never silenced, and Context7 is the project's MCP

- **Status:** ✅ accepted
- **Revised by:** ADR-046 — the installer no longer warns when Context7 is
  missing. Rule 17 and its duty to report stand.
- **Date:** 2026-09-18
- **Decision:** Official documentation and MCPs are always consulted and never
  silenced. If what they say clashes with an ADR, the clash is reported, not
  hidden; a verifiable fact (an API change, a deprecation, a CVE) overrides a
  preference until the ADR is revised. Rule 17 names **Context7** as the MCP
  every project uses, with the pattern `resolve-library-id` followed by
  `query-docs` at the installed version. The installer warns if Context7 is not
  configured.
- **Reason:** An old decision cannot be allowed to override a new fact, or it
  becomes a lie that hides security issues and breaking changes. At the same
  time, the rule must be visible enough that no project "forgets" to consult the
  docs. Naming Context7 in layer 1 makes the requirement explicit, while keeping
  the obligation to report when the MCP does not answer.
- **Rejected:** keeping a curated list of links; naming Context7 only "if
  available"; saying "the ADR overrides the docs" without distinguishing fact
  from preference.

## ADR-028 — Prettier uses 80 columns everywhere

- **Status:** ✅ accepted
- **Date:** 2026-09-18
- **Decision:** The harness uses a single Prettier configuration with
  `printWidth: 80` for every file type. There is no override for Markdown; prose
  and code share the same width. The other keys are the canonical ones:
  `tabWidth: 2`, `semi: true`, `singleQuote: true`, `trailingComma: "all"`,
  `endOfLine: "lf"`, `proseWrap: "always"`.
- **Reason:** A single width keeps diffs predictable and avoids the surprise of
  a line wrapping differently because of its file extension. Eighty columns is
  narrow enough for side-by-side diffs and wide enough for JavaScript.
- **Rejected:** per-file-type `printWidth` overrides; a wider code width.

## ADR-029 — The public harness is JavaScript and English

- **Status:** ✅ accepted
- **Date:** 2026-09-18
- **Decision:** The public harness is scoped and written as follows:
  - **JavaScript/Node** — the harness targets JavaScript projects, and does not
    pretend to be language-neutral.
  - **English throughout** — code, identifiers, configuration keys, mark keys,
    templates, commands, agents and documentation are all in English.
  - **Projects write in their own language** outside the harness marks. The
    harness never injects non-English text, neither inside nor outside the
    marks.
  - **The boundary is the mark, not the language.** What is inside a harness
    mark belongs to the harness; what is outside belongs to the project.
- **Reason:** A public harness needs a clear scope and a single language to be
  copyable and maintainable. Pretending to be language-neutral hides what the
  tool actually does; allowing bilingual templates would make project prose
  drift silently between repositories.
- **Rejected:** a language-neutral harness; translating templates per project;
  using language as the boundary between harness-owned and project-owned text.

## ADR-030 — Node 24, pnpm 10, `.gitattributes`, and pnpm settings in `pnpm-workspace.yaml`

- **Status:** ✅ accepted
- **Revised by:** ADR-048 — "pnpm only" binds every repo with Node code, and no
  longer a repo that has none.
- **Date:** 2026-09-18
- **Decision:** The harness pins its toolchain and repository conventions as
  follows:
  - **pnpm only**, never npm. Version pinned to **10.34.1** in `packageManager`.
  - **Node 24.x** in `.nvmrc` and `engines.node`.
  - **pnpm settings** — `minimumReleaseAge`, `saveExact`, `ignoreScripts`, etc.
    — live in **`pnpm-workspace.yaml`**, not in `.npmrc`. `.npmrc` is reserved
    for registry and authentication only.
  - **`.gitattributes`** is mandatory from the first commit:
    `* text=auto eol=lf`, with Windows scripts (`*.ps1`, `*.bat`, `*.cmd`) using
    CRLF. This keeps line endings deterministic across Win11 and Ubuntu.
  - The general rule for new projects is: pin the **highest LTS that the stack
    accepts**, reading the ceiling from declared dependencies, not inventing it.
- **Reason:** A harness that tells tools what to do is more useful than one that
  pretends to be neutral. pnpm 10 is stable, Node 24 is the active LTS, and
  `pnpm-workspace.yaml` is the only place pnpm reliably reads these settings in
  pnpm 10 and beyond. Keeping them in `.npmrc` has already silently disabled
  quarantine in several repos. Mixed line endings are a real cross-platform
  hazard: a CRLF `.nvmrc` reads as `"24\r"` and breaks both CI and the local
  version switcher.
- **Rejected:** npm; putting pnpm settings in `.npmrc` with kebab-case keys
  (works today, breaks silently later); pinning a Node number in layer 1 instead
  of stating the rule; leaving `.gitattributes` out and relying on editor
  settings.

## ADR-031 — The verification checks stay, with their limits

- **Status:** ✅ accepted
- **Revised by:** ADR-033 — item 6, `asvs-age`, left `verify` and runs on a
  schedule. The other six stay, with their limits unchanged.
- **Revised by:** ADR-040 — item 4, `vocabulary-guard`, left `verify`: the words
  it watched were not being written.
- **Revised by:** ADR-043 — item 3, `marks-guard`, is gone: no project carries
  an old-language mark or an unmanaged family.
- **Date:** 2026-09-18
- **Decision:** The repo keeps five dedicated guards plus two standard checks in
  `verify`:
  1. `format:check` — Prettier in check mode.
  2. `leak-guard` — scans for absolute paths and private names. The **name
     check** only runs where the private-name list is available; in CI it is
     skipped and reported as a declared exception.
  3. `marks-guard` — detects orphan mark families and old-language marks.
  4. `vocabulary-guard` — catches words an ADR explicitly ruled out.
  5. `check-links` — checks every **relative** Markdown link and anchor.
     Absolute URLs and mail links are ignored: their availability depends on the
     network, and a CI that fails for external reasons is soon ignored.
  6. `asvs-age` — reads the stamped date in
     `reference/security/source/README.md` and **cuts `verify` after 180 days**.
  7. `test` — the test suite.
- **Reason:** Each guard watches something a human would miss but that degrades
  the published repo: leaks, broken links, unmanaged marks, drifting vocabulary,
  or a stale security standard. The limits are part of the design: a name check
  without the name list would either publish the names or pass silently, and the
  180-day window was derived from OWASP release history.
- **Rejected:** dropping any of the guards; dropping `templates/CLAUDE.md`
  instead, because the code writes the pointer line directly.

## ADR-032 — MIT for the harness, and `reference/security/` stays under CC BY-SA 4.0

- **Status:** ✅ accepted
- **Revised by:** ADR-034 — the exception moved out of `LICENSE` into
  `LICENSE-EXCEPTIONS.md`. The split of the two licences is unchanged.
- **Date:** 2026-09-18
- **Decision:** The repository is published under **MIT**. The exception,
  declared inside the `LICENSE` file itself, is `reference/security/`: it is
  adapted from the OWASP ASVS and remains under **CC BY-SA 4.0**.
- **Reason:** The ASVS is © 2008-2025 The OWASP Foundation and is share-alike;
  relicensing it under MIT would be false. Putting everything under CC BY-SA
  would impose copyleft on a harness meant to be copied without conditions.
- **Rejected:** a separate `NOTICE` file — a second file nobody opens does not
  inform anyone.

## ADR-033 — A check that time alone can redden runs on a schedule, not on every change

- **Status:** ✅ accepted
- **Revised by:** ADR-053 — `asvs:check` now exits 1 when the content changed
  without a version bump. The schedule stands.
- **Date:** 2026-09-20
- **Decision:** `asvs:age` leaves `verify` and moves, with `asvs:check`, to a
  scheduled workflow (`.github/workflows/asvs.yml`) that runs monthly and on
  demand. This is the one exception to ADR-009: the CI workflow still invokes
  `pnpm run verify` and nothing else, and no second list of checks is enumerated
  anywhere — the scheduled workflow asks a different question, about the
  repository rather than about a change. The test for belonging in `verify` is
  whether editing the repo can turn the check green.
- **Reason:** `asvs:age` cuts when the stamped check date is over 180 days old,
  so it reddens because time passed, not because anything changed. In a public
  repository that lands on a contributor's pull request, for a reason they did
  not cause and cannot fix: clearing it needs the network and a regenerated
  sheet, which is the maintainer's work. A red nobody can fix is a red everyone
  learns to ignore, which is the harm ADR-009 exists to prevent. The rule is
  already written in `templates/ci.yml`, next to `pnpm audit`, and had simply
  never been applied here.
- **Consequence, accepted:** GitHub disables a scheduled workflow after 60 days
  without activity in a public repository. If this one stops, nothing announces
  it; `workflow_dispatch` and the two commands run locally are the recovery.
  `asvs:check` also exits 0 when the tag's CSV changed without a version bump,
  so that case is printed and not signalled.
- **Rejected:** leaving it in `verify` and accepting the red; making it warn
  instead of cut, which contradicts guards that fail rather than warn; deleting
  `asvs:age`, which is the only one of the two that needs no network.

## ADR-034 — The licence exception lives beside `LICENSE`, not inside it

- **Status:** ✅ accepted (2026-11-11; proposed 2026-09-21)
- **Decision:** `LICENSE` carries the MIT text and nothing else. The
  `reference/security/` exception moves to `LICENSE-EXCEPTIONS.md`. Which files
  are under which licence does not change.
- **Reason:** GitHub detects a licence by matching the file against the known
  texts. The appended exception dropped the match: `gh repo view` reported
  `licenseInfo.key: "other"`, so the repository showed no MIT badge and did not
  answer a `license:mit` search. That is the opposite of what ADR-032 wanted —
  to state the licence clearly — and the appendix was what cost it.
- **Rejected:** leaving a one-line pointer at the foot of `LICENSE`, because it
  is the same bet that just failed and the match threshold is not ours to know;
  a `NOTICE` file, still, for the reason ADR-032 gave — the name says nothing
  about what is inside, while `LICENSE-EXCEPTIONS.md` is read from its title.

## ADR-035 — The `@AGENTS.md` import stays, and it is the `CLAUDE.md` beside it that makes it necessary

- **Status:** ✅ accepted
- **Revised by:** ADR-052 — the decision stands; of its reasons, only the
  `CLAUDE.md` that hides `AGENTS.md` still holds.
- **Date:** 2026-09-21
- **Revises:** ADR-023 — the decision is unchanged; its reason no longer holds
  as written.
- **Decision:** `/init-project` keeps writing a `CLAUDE.md` whose first line is
  `@AGENTS.md`. What changes is what the harness may claim about it. **"Without
  the import, `AGENTS.md` is invisible to the session" is only true where a
  `CLAUDE.md` exists** — and it exists because this harness wrote it. The
  precise statement, and the one the prompts must carry, is that **a `CLAUDE.md`
  in the working directory or above it suppresses `AGENTS.md`, and the import is
  what puts it back**.
- **Reason:** Claude Code reads `AGENTS.md` natively from **v2.1.277** through
  its built-in `agents-md` plugin, and its default mode
  (`claude-md-or-agents-md`) reads `AGENTS.md` **only where no `CLAUDE.md` or
  `CLAUDE.local.md` sits in the working directory or above it**. _Measured
  2026-09-21: v2.1.278 installed here, so the native path is live on this
  machine and the old blanket claim is now false on it._ The import is still the
  right shape for three reasons the native path does not cover: **portability**
  — the official docs list five kinds of session that cannot read `AGENTS.md`
  directly (a version below v2.1.277, a provider that fetches no feature flags
  such as Bedrock, telemetry disabled, the first session after an install or
  upgrade, and `disableAllHooks` / `allowManagedHooksOnly`), and the import is
  what works in all of them; **verifiability** — an `AGENTS.md` read natively is
  **not listed** in `/memory` or under **Memory files** in `/context`, while an
  imported one is visible through its `CLAUDE.md`, which is rule 1 applied to
  the harness's own loading; **hooks** — `InstructionsLoaded` hooks do not fire
  for a natively read `AGENTS.md`, and do fire for one reached through the
  import. The docs say so outright: _«A `CLAUDE.md` containing `@AGENTS.md`: you
  can leave it. Keeping the import never makes Claude read `AGENTS.md` twice,
  whichever Project instructions value you use.»_
- **Rejected:** dropping `CLAUDE.md` so the native path takes over — it trades a
  one-line file for five session types that then read no instructions at all,
  and costs the `/context` check that proves the file loaded; a symlink from
  `CLAUDE.md` to `AGENTS.md`, which the same docs rule out on Windows, where git
  checks it out as a one-line text file unless `core.symlinks` is on — this
  harness already refuses it in `commands/init-project.md` and now cites a
  source for it; setting `claude-md-and-agents-md`, because it is a per-machine
  setting and a project cannot depend on it (Claude Code ignores it in project
  and local settings files).
- **Source:** <https://code.claude.com/docs/en/memory>, read 2026-09-21.

## ADR-036 — Rule 8 stays exceptionable by the owner, after the agent asks; `layer1.md` is unchanged

- **Status:** ✅ accepted (2026-11-11; proposed 2026-10-19)
- **Decision:** When a project's `CLAUDE.md` carries its own commit-message rule
  (another language, free format, no Conventional Commits), `/init-project`
  keeps it as a declared exception to rule 8, with its reason and scope, **after
  asking the owner**. Rule 14 keeps its list of what is never an exception
  (security, AI traces, pushing) and does not grow: the language or format of
  commit messages is not on it. Nothing in `layer1.md` changes.
- **Reason:** Two failures were measured on 2026-10-18 and 2026-10-19 with a
  small model. One run migrated «always sign with `Co-Authored-By`» as an
  exception to rule 7, which is what the list in rule 14 exists to stop. After
  that was fixed, another run dropped «commit messages in Spanish» together with
  it, calling it a contradiction of layer 1 — a legitimate rule of the owner's,
  lost without asking. Both come from the same missing line between a rule the
  owner may waive and one they may not, and that line is already rule 14.
- **Rejected:** making rule 8 non-exceptionable in `layer1.md`, which would
  force every project to rewrite its history convention to adopt the harness;
  adding commit language to the never-exception list, for the same reason;
  letting the agent drop the rule as «contradicts layer 1».

## ADR-037 — The no-Node check is a text rule in the commands, not a hook

- **Status:** ✅ accepted (2026-11-11; proposed 2026-10-19)
- **Decision:** `commands/init-project.md` and `commands/propagate.md` open with
  a Step 0 that runs `node -v` and, if it fails, stops with a fixed sentence and
  writes nothing: no later step, no `pnpm` or `npx` in its place, no file by
  hand. A test guards both commands (a `node *` entry in `bash-allow`, a Step 0
  before Step 1, the check, the stop and the ban on a hand-made substitute).
  `node -v` is used rather than `command -v node` because the commands'
  allow-list has `node *` and not `command`.
- **Reason:** An agent session takes its Node from the terminal that launched
  it, not from the project, so a session started with no Node answers «command
  not found» and the model improvises. _Measured 2026-10-19 with `qwen3.7-plus`
  and `PATH=/usr/bin:/bin`: without Step 0, none of 3 runs stopped and they
  changed 4, 1 and 0 files; with it, 3 of 3 stopped with the sentence and
  changed none._ Three runs against three, one model, the command given as an
  attachment and not as a subtask: it shows the text works, it does not prove it
  in the TUI.
- **Rejected:** a hook or plugin, which is deterministic but is code outside the
  harness, differs between Claude Code and OpenCode, and the harness writes one
  file per project and installs no hooks; a check inside the script, because the
  script is Node and never runs when there is none.

## ADR-038 — `commit-all` runs on Haiku in Claude Code; opencode keeps the session's model

- **Status:** ✅ accepted (2026-11-11; proposed 2026-10-19)
- **Decision:** A source may declare `model: fast`, a tier and never a model id.
  Claude Code gets `model: haiku`, an alias that follows the latest Haiku.
  opencode gets no model — the command runs on the session's, as before — and
  `sync-global` says so under what does not travel. `commit-all` is the first,
  after its text was reinforced: an attribution request loses to rule 7, a
  secret file is checked by name with `git check-ignore` and never opened, a
  file the owner asks to change is read before it is added to, the body is a
  `- <file>: <change>, because <reason>` list, and no `!` means no
  `BREAKING CHANGE` footer.
- **Reason:** Measured 2026-10-18 and 2026-10-19 in a throwaway repo with four
  logical blocks pending and an unignored `.env`, the model read from the API's
  own record — a model asked which model it is answered wrong both ways. _Before
  the reinforcement:_ Haiku signed one commit of four with `Co-Authored-By`,
  following Claude Code's attribution reminder; `glm-5.3-flash-free` read the
  `.env` and overwrote `.gitignore`; both wrote prose bodies. _After it:_ Haiku
  in auto mode passed 3 of 3, and twice said in its report that the rule beat
  the reminder; `glm-5.3-flash-free` passed 2 of 3, and the third put the README
  in the `fix` commit. A command's `model` applies in both TUIs, auto mode
  included, and **not** in `claude -p` or `opencode run`. A model that no longer
  exists fails with `Model unavailable` rather than falling back. In opencode, a
  command's model outside a subtask switches the whole session and stays (a
  `model-switched` event; the next command failed on it).
- **Rejected:** a model id in the source, which is one provider's word; for
  opencode, a model per machine in an environment variable or a `.env`, because
  the owner works from several machines and a value that lives on each one is a
  value nobody knows — and a model id is no secret, so a `.env` would only hide
  it; a free opencode model fixed in the repo, since every free one is free "for
  a limited time" and glm passed 2 of 3, not 3 of 3; picking the first `-free`
  model `opencode models` offers, which would swap in a model nobody measured;
  the `use-haiku` and `commit` plugins from better-claude, which are code
  outside the harness (ADR-037). _Decision of the owner, 2026-10-19._
- **Source:** <https://code.claude.com/docs/en/slash-commands> and
  <https://opencode.ai/v2/docs/commands>, read 2026-10-19.

## ADR-039 — In opencode the subagents are an allow-list, Context7 included, and only V2 is written

- **Status:** ✅ accepted (2026-11-11)
- **Revised by:** ADR-044 — the agents no longer carry `temperature`, so nothing
  goes under `request.body`. The rest stands.
- **Decision:** The four subagents are written in opencode's native V2 format:
  `permissions` opens with a deny-all and then allows only what the source lists
  — `read`, `grep`, `glob`, the `bash-allow` commands, and the MCP servers named
  in a new `mcp:` field. Because the deny-all wipes out the rules that come
  before it, each agent repeats opencode's `.env` ask rules after its read
  allow, and its own `external_directory` rules for `~/.claude/reference/`. The
  four grant `context7`: `mcp__context7__*` in Claude Code, `context7_*` in
  opencode. Commands spell the flag `subagent`, and neither agents nor commands
  carry `name`, which V2 does not have. Temperature goes under `request.body`.
  Opencode V1 is no longer written.
- **Reason:** Measured 2026-11-11 with `opencode debug agents` on 2.1.3 and
  2.2.5: the V1 frontmatter denied only `edit` and the shell over a base that
  allows everything, so the read-only subagents could still drive Playwright,
  fetch the web, load skills and — since 2.2.2 — generate images, which writes a
  file and spends credit. Claude Code's `tools:` was already an allow-list; the
  two now match. Context7 is granted in both because rule 17 sends every agent
  to it, and the subagents had it in neither. Measured in execution the same day
  on 2.2.5: `reviewer` had no `webfetch` at all, Context7 answered, `ls` was
  denied; a command with `subagent: true` ran in a child session. All three
  machines run V2.
- **Rejected:** denying image generation in `opencode.json`, because the owner
  uses it from the main agent; denying the known actions one by one, which
  leaves open every action opencode adds later — image generation arrived that
  way; keeping V1 with a catch-all deny, since V2 translates V1 only as a
  deprecated path, and a translation that stops leaves the agent unrestricted
  without a word. _Decision of the owner, 2026-11-11._
- **Source:** <https://opencode.ai/v2/docs/permissions>,
  <https://opencode.ai/v2/docs/agents>, <https://opencode.ai/v2/docs/commands>
  and <https://code.claude.com/docs/en/sub-agents>, read 2026-11-11; opencode's
  `packages/core/src/config/plugin/agent.ts` at `v2.2.5`.

## ADR-040 — `vocabulary-guard` leaves `verify`

- **Status:** ✅ accepted (2026-12-06)
- **Decision:** `bin/vocabulary-guard.mjs` and its test are deleted, and
  `verify` no longer runs it. This revises item 4 of ADR-031; the other guards
  stay.
- **Reason:** Measured 2026-12-06 with `git grep -w`: none of the five words in
  its `REJECTED` list appeared anywhere outside the guard itself. It watched
  words nobody writes, and the glossary it enforced is kept, and arbitrated, in
  the private notebook.
- **Rejected:** keeping it as cheap insurance — it was about 160 lines of code
  and test guarding against something that had stopped happening.

## ADR-041 — `foundations` no longer looks for `pnpm <script>` without `run`

- **Status:** ✅ accepted (2026-12-06)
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

## ADR-042 — Taking the harness out is `--remove` on the two commands that put it in

- **Status:** ✅ accepted (2026-12-06)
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

## ADR-043 — The marks are read in English only, `layer1` the one family, and `marks-guard` goes

- **Status:** ✅ accepted (2026-12-06)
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

## ADR-044 — The agents no longer carry `temperature`

- **Status:** ✅ accepted (2026-12-06)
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

## ADR-045 — `sync-global` no longer checks opencode's permission for `reference/`

- **Status:** ✅ accepted (2026-12-06)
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

## ADR-046 — `sync-global` no longer checks that Context7 is configured

- **Status:** ✅ accepted (2026-12-06)
- **Decision:** `context7Notice` and `opencodeServers` are deleted from
  `bin/sync-global.mjs`, with their tests, and the installer no longer reads
  `~/.claude.json`. This revises ADR-027 on the install-time warning only —
  Context7 is still the MCP every project uses, and rule 17 still has the agent
  say so when it does not answer — and ADR-021, whose installer read that file.
- **Reason:** It checked at install time what rule 17 already demands at run
  time, where the failure shows. On the main PC the notice never fired. Not
  opening `~/.claude.json` also takes away a read of a file whose entries may
  carry an API key.

## ADR-047 — `/init-project` no longer asks for the `Areas:` list; `security` proposes it whole

- **Status:** ✅ accepted (2026-12-06)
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

## ADR-048 — «The environment» applies only to a repo with Node code

- **Status:** ✅ accepted (2026-12-06)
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

## ADR-049 — Rule 16 reminds the developer to run `npx autoskills`, and no longer asks for the lock

- **Status:** ✅ accepted (2026-12-06)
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

## ADR-051 — `architect`, `reviewer` and `tester` leave; checking stays in the session

- **Status:** ✅ accepted (2026-12-16)
- **Decision:** The agents `architect`, `reviewer` and `tester` are removed from
  `agents/`, and layer 1 rule 18 ("When work is reviewed, this is the shape"),
  which named them, goes with them; it was the last rule, so nothing renumbers.
  `security` stays, unchanged. ADR-004 stands for what remains: the one agent
  left is still global. The README's agents list and its review shape shrink to
  `security`. ADR-050 is skipped here: it is reserved for work on another
  branch.
- **Reason:** Measured on 2026-12-13 with Claude Code 2.1.346 and
  `claude-opus-5-5` at `high` effort, on a clone of `7eb33de` with planted bugs:
  the same task in a normal session, once asking it to delegate and once with
  the agent tool blocked, three runs each. Every run in both arms found every
  planted bug (three for `reviewer`, one for `tester`). Median list cost:
  `reviewer` 0.300 vs 0.123 USD, `tester` 0.234 vs 0.106; median time 72 vs 29 s
  and 48 vs 21 s; the ranges do not overlap. The arm without the agent did not
  have the agent's prompt either, and still found everything: what was paid for
  was the handoff and the prompt text, not a finding. In one run the session
  re-checked the subagent's report and caught a quote the subagent had invented:
  delegating did not replace the check, it doubled it. `architect` was not
  measured; it leaves on judgment — the same handoff, carrying design advice
  that is not specific to any project. `security` stays because it carries a
  procedure the session does not know on its own: read the level from
  `## Security` in the project's `AGENTS.md`, and at L2 or L3 open
  `reference/security/` (OWASP ASVS 5.0.0) and cite requirement ids. Without it
  the ASVS sheets would ship and nobody would open them.
- **Consistent with** (read on 2026-12-16, after the measurement): Anthropic's
  [Prompting Claude Opus 5](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5),
  "Controlling subagent spawning" — delegation "multiplies cost and time when
  applied to small tasks", and "do not use subagents to verify or double-check
  your own work".
- **Not measured:** `architect`; a change too large for the session to review
  whole; opencode with other models; `security` itself.
- **Lost:** `architect`'s design checklist (boundaries, data flow, coupling,
  failure modes, reversibility, operational fit); `tester`'s instruction to say
  whether a red comes from the environment or from the code; three review roles
  that could not write files, in Claude Code and in opencode; and the "Review"
  section of every project's `AGENTS.md`.
- **Rejected:** keeping the agents and saying in each `description` when handing
  work to them pays — an earlier attempt, never merged — because the data gave
  no case where an agent found more than the session; removing `security` with
  them — it is the only prompt that opens the ASVS sheets while working.

## ADR-052 — The `@AGENTS.md` import stays for one reason: another `CLAUDE.md` can hide `AGENTS.md`

- **Status:** ✅ accepted (2026-12-29)
- **Revises:** ADR-035 — the decision is unchanged; most of its reasons expired.
- **Decision:** `/init-project` keeps writing the one-line `CLAUDE.md`. The
  harness gives one reason for it: a `CLAUDE.local.md`, or a `CLAUDE.md` in a
  folder above, switches off the native reading of `AGENTS.md` without a word,
  and the import keeps it loading. It no longer cites Bedrock, telemetry,
  disabled hooks or `/context`.
- **Reason:** Measured on 2026-12-29 with Claude Code v2.1.358, in throwaway
  repos. `AGENTS.md` alone was read, also with telemetry off and with
  `disableAllHooks`, and `/context all` listed it. A `CLAUDE.local.md` beside
  it, or a `CLAUDE.md` one folder above, hid it; adding the import brought it
  back in both. Bedrock was not measured: the docs say it works from v2.1.281.
- **Source:** <https://code.claude.com/docs/en/memory>, read 2026-12-29.

## ADR-053 — `asvs:check` fails when the ASVS content changes without a version bump

- **Status:** ✅ accepted (2026-12-31)
- **Revises:** ADR-033 — only the consequence it accepted, that this case was
  printed and not signalled.
- **Decision:** `asvs:check` exits 1 when the CSV differs from the recorded
  sha256, as it already did for a newer version. `asvs:update` regenerates the
  sheets and exits 0.
- **Reason:** The URL the sheet is checked against uses `v5.0.0`, which in
  OWASP's repository is a branch and not a tag, so its content can move. With an
  exit of 0 the monthly workflow stayed green and the change was only in a log
  nobody opens.
- **Rejected:** pointing the URL at the `v5.0.0_release` tag, which would hide
  corrections OWASP makes on the branch.

<!-- Guidance, copied from the harness's DECISIONS template when this file
     was created. **Nothing rewrites it**: it is not a managed block, so
     edit it freely, or delete it once the habit is yours.

  🔴 IT IS BORN `🔶 proposed`. Only the owner moves it to `✅ accepted`.
  Writing "decided" over your own conclusion is the specific failure this rule
  came from.

  STATUSES: 🔶 proposed · ✅ accepted · 🗑️ withdrawn (never accepted). An
  accepted entry is never deleted; if it stops holding, another one revises it.

  FORMAT, and it is not cosmetic — every entry opens exactly like this:

      ## ADR-0NN — Title in one line, stated as a fact

      - **Status:** 🔶 proposed (YYYY-MM-DD)
      - **Decision:** …
      - **Reason:** …
      - **Rejected:** … (only if there was a real alternative)

  WHAT IS CHECKED AND WHAT IS NOT, said out loud so nobody manufactures
  violations: ONLY `Status` is machine-checked. `Decision`, `Reason` and
  `Rejected` are GUIDANCE — an entry without them breaks nothing. They are
  asked for because they are what gives the entry value in six months, but
  their presence cannot be verified: a `Reason:` full of filler would pass any
  test, so checking it would grant false rigour.

  🔴 THE STATUS GOES IN ITS FIELD, NOT APPENDED TO THE TITLE. This file is born
  without a real example on purpose — a fake one invites leaving it there — so
  the format is stated here or it gets guessed. Guessed, the status ends up as
  a title suffix: the file looks right and a check looking for the field goes
  red.

  WHEN TO WRITE ONE: when the answer to "why is it like this?" is not visible
  in the code. If it is visible, no entry is needed.

  REASON ≠ JUSTIFICATION: "the client asked for it" or "it is cleaner" are not
  reasons. A reason cites something that happened, something measured, or a
  real constraint. If the only reason is a preference, say it is a preference.

  FIGURES COME FROM A COMMAND, not from memory. A number written by eye looks
  verified precisely because it is a number, and ages without anyone looking.

  NUMBERING: sequential and never reused. If a number is skipped, leave it
  skipped and say so — recycling it breaks the links of whoever cited it.

  SIZE: no cap. This file is read **deliberately**, not every session, so
  growing costs no context. What matters is that each entry stands alone:
  whoever reads it in a year will not have the thread in front of them.

-->
