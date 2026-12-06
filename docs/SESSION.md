# SESSION — where we left off

> **What it answers:** where we left off and what to do next. · **Who reads
> it:** whoever picks the work back up. · **How it is pruned:** it is
> **overwritten** — git keeps the history (`git log -p docs/SESSION.md`).

🔴 **Temporary, branch-only.** This file and [`ROADMAP.md`](./ROADMAP.md) exist
for the reduction work on `refactor/reduce-harness`. **Both are deleted before
the merge into `main`**, in a commit of their own.

**Last updated:** 2026-12-06 · main PC

---

## State

| What                     | Where                                                                   |
| ------------------------ | ----------------------------------------------------------------------- |
| Reduction of the harness | branch `refactor/reduce-harness`, phases in `ROADMAP.md`; 1 to 7 closed |
| Commits                  | 58 ahead of `main` at the close of phase 7, none pushed, no upstream    |
| Phase 4                  | merged here from `refactor/reduce-sync-global` (`3705edc`)              |
| Detailed plan            | `docs/reduction-PLAN.md` — git-ignored; phase 8's data in `.local/`     |
| Pending checks           | ❓ 5–6 at the top of the plan, and phase 4's, in «Blocked» below        |

`pnpm run verify` green at the close: 236 tests, the leak guard with the name
list loaded.

## ⚠️ Start here

### 1. One decision first: what ADR-008 still says about the skills folders

`ADR-pending:skills-autoskills-only` drops from layer 1 both the lock and "the
skills folders are git-ignored", and its _Rejected_ line says the same reasoning
holds for the folders. But it is written as revising **only** ADR-008's lock
sentence, and the `Revised by` note on ADR-008 says "the rest of this decision
stands". So ADR-008 still decides "`.claude/` and `.agents/` are git-ignored"
and still rejects versioning them, while nothing in the harness says so any more
and the new ADR argues against it. **The record contradicts itself.**

**Recommendation:** widen the revision to ADR-008's folders sentence and its
_Rejected_ item about versioning them; the measuring part of ADR-008 stands. Two
text edits, in `DECISIONS.md` (the `Revised by` note) and in
`DECISIONS-pending.md` (the _Decision_ line). **Waiting on the owner;** it does
not touch `layer1.md`, so it does not block the sweep.

### 2. Phase 8, the sweep

It writes into the real projects: **propose it and stop for the owner's go-ahead
before any `--apply` against a real repo.** `layer1.md` is final for this
branch; phase 9 only rewrites the README.

**Scope.** 17 git repos under `~/projects` that carry layer 1, plus one synced
by MEGA that is not git and gets no commit — **its path was never measured: ask
the owner.** Out: an old clone of this repo and the private notebook (plan § 5).
The names, per-repo figures and line numbers are in `.local/phase8-sweep.md`,
not here: this repo is public.

**Re-measure first** (rule 1; the rehearsal clones lived in a session scratchpad
and are gone):

1. `git fetch` and `git status` in each repo. On 2026-12-06 all were on `main`,
   none had `AGENTS.md` modified, four had other uncommitted files — left alone
   — and two have no upstream.
2. Rehearse again on fresh copies: `git clone --local <repo> <scratch>/<repo>`,
   then `pnpm run propagate <the copies>` dry and with `--apply`, and
   `git diff --shortstat` in each copy.
3. **Expected:** +9 −10 in 16 repos, the layer 1 block only (the Node line, the
   indented notes of rules 10 and 16, the new rule 16). One repo +14 −12: it
   also carries a refresh it already had pending (the newer text of rule 2).

**The sweep itself, once approved:** `pnpm run propagate <repo>... --apply` from
this repo; check `git diff` in each; then one commit per repo,
`docs(agents): refresh layer 1 from the harness` — what they already use. **No
push:** the owner decides it per repo. The MEGA one gets no commit.

**What it will print, and is not a failure:**

- **Rule citations by number outside the marks**, in 8 repos: all valid numbers.
  🔴 **Two cite rule 16 for the lock**, which rule 16 no longer mentions: point
  those out to the owner by line.
- **A missing `docs/DECISIONS.md`** (rule 13) in 2 repos, already missing
  before: the mould is offered, never written.

**Prettier.** The refreshed `AGENTS.md` was checked against each real repo's own
Prettier and config through `--stdin-filepath`, without writing. **The block
passes in all 14 that could be measured.** Three already fail today on lines
outside the block — not the sweep's doing. Three have no root `node_modules` and
were not measured.

**Layer 2 the sweep leaves stale** — the owner's prose: point it out, never edit
it (`.local/phase8-sweep.md` § 11.6):

- the Python repo's exception table for rules 9–11, unneeded with the Node line;
  it also lacks `.gitattributes`;
- two repos' declared exceptions for a git-ignored `skills-lock.json`, unneeded
  now;
- three repos that mention the lock as a rule (one of them as history, which can
  stay).

**Verification:** a dry `propagate` over all of them reports every repo as
current; in the Python repo the block says the section does not apply;
`pnpm run verify` here stays green.

### 3. After phase 8

Phase 9: the README (plan § 9.7), then the merge preparation under «Waiting on
the owner».

🔴 **Nothing is installed on any machine until the reduction ends.** Until then
`sync-global` runs only with `--dest` in a scratch folder, and `propagate` and
`init-project` only on `git clone --local` copies (plan § 2) — **phase 8's
`--apply` on the real repos is the one exception, and only with the owner's
go-ahead.** What is installed today is behind but harmless: two report notes the
code no longer prints, and a `temperature` neither tool applies. `sync:check`
reports it drifted until the install. Besides, `sync-global` reads the working
tree, so a deploy while a session has files half edited would ship them half
edited.

## What phase 7 did

`36b9d06`…`a59d2c6`, detail in `ROADMAP.md`:

- `layer1.md`: the notes of rules 10 and 16 indented; `## The environment` opens
  with a line limiting it to repos with Node code
  (`ADR-pending:environment-node-only`, revising ADR-030).
- Rule 16 reduced, by the owner's decision, to "the developer runs
  `npx autoskills`", without the lock, the folders or the global skills note.
  The `init-project` warning about a hidden lock and its two tests are gone (one
  could not fail: it looked for "rule 21"), and so is its section in
  `reference/init-project/gitignore.md`; step 6 of `/init-project` is a short
  reminder (`ADR-pending:skills-autoskills-only`, revising ADR-005 and part of
  ADR-008 — see «Start here» 1).
- The harness's own `AGENTS.md` block copied by hand; its reading list counts
  three questions, not two; the `servesRepo` comment fixed.

## The finished branches

- `refactor/reduce-foundations` and `refactor/reduce-sync-global` are merged
  here whole. 🔴 **The worktree `../harness-foundations` and both branches stay
  until the owner says to delete them.**
- **New ADRs still go to `docs/DECISIONS-pending.md`** as `ADR-pending:<slug>`,
  never numbered into `DECISIONS.md` until the merge into `main`.

## Delegating to opencode

The owner's instruction: whatever can be delegated goes to **opencode with Qwen
3.8 Flash**, and it reports in a Markdown file that is checked here and then
deleted.

- **Model:** `opencode-go/qwen3.8-flash` (from `opencode models`, 2026-12-06).
- **How:** from the repo root, with the prompt in a file under
  `.local/reports/`,
  `opencode run -m opencode-go/qwen3.8-flash --title "<task>" "$(cat <prompt-file>)" < /dev/null`.
  **Without `< /dev/null` it waits on stdin and never starts.** No `--auto`: it
  approves every permission not explicitly denied. A measuring task took 13 to
  14 minutes: give it a `timeout` of 20.
- **What is delegated:** measuring and gathering — sweeps, line counts, who
  imports or names a file — read-only, in this repo or in the harnessed
  projects; and first drafts of small text fixes. **Phase 8's re-measuring (step
  2.1 and 2.2 above) fits; its `--apply` does not.**
- **What is not:** decisions, ADRs, commits, `--apply` against real projects,
  writing anywhere outside this repo, and `.env` or `.private-names`.
- **The report:** `.local/reports/<phase>-<topic>.md` (`.local` is git-ignored),
  with each command it ran **and its literal output**, the files it touched, and
  what it could not check.
- **Checked before use:** its commands are run again here, and a figure that
  does not reproduce is not used (rule 1). The first report missed one test of
  17 by searching single quotes only. **Then the report is deleted.**
- **Give it `rg`, not `grep`, for regex sweeps.** Git Bash's GNU grep 3.0 does
  not match `\b` after a group or a class: the phase 3 sweep, as written,
  returned zero everywhere. Qwen caught it and switched to `rg`.

## Waiting on the owner

- **ADR-008 and the skills folders** — «Start here» 1.
- **Ten ADRs are `🔶 proposed`:** ADR-040 in `DECISIONS.md`, and in
  `DECISIONS-pending.md` `ADR-pending:pnpm-short-form`, `remove-flag`,
  `english-marks-only`, `no-temperature`, `no-permission-notice`,
  `no-context7-notice`, `no-areas-question`, `environment-node-only` and
  `skills-autoskills-only`. Only the owner accepts them.
- **The 14 retired marks** (`reglas:inicio`, `reparaciones:inicio/fin`) left in
  8 projects are plain text now: deleting them by hand is optional, and the
  owner's.
- **The Qwen reports** of phase 2 are still in `.local/reports/`: delete them or
  keep them, the owner's call.
- **The push, with its PR.** CI runs only on pushes to `main` and on pull
  requests: nothing on this branch has been verified by CI yet.
- **Before the merge into `main`:** give each pending ADR the next free number,
  move it to `DECISIONS.md`, fix what `git grep ADR-pending` finds, delete
  `DECISIONS-pending.md`, and delete this file and `ROADMAP.md`. Then **the one
  install**, on each of the three machines:
  `pnpm run sync:global --dest <home>`, dry first, then `--apply`; and
  `sync:check` clean after it.

## Watch out for this

- **The plan is not on other machines:** `docs/reduction-PLAN.md` is
  git-ignored, so it exists only where it was written — and so does
  `.local/phase8-sweep.md`: **phase 8 runs on the main PC.** Elsewhere,
  `ROADMAP.md` is the only guide.
- **No project names in this repo's files:** it is public, and the leak guard
  fails on any name in `.private-names`, in the git-ignored plan too. Per-repo
  detail goes in `.local/`, which the guard skips.
- **A figure handed over by another session is measured again.** Phase 4's
  hand-over gave «484 out, 68 in»; `git diff --shortstat` gave 480 and 77, after
  two later commits.
- **Scripted edits: compute offsets after each replacement, not before.** A
  `node -e` edit that took both positions first and then replaced text above
  them garbled `commands/init-project.md`; it was caught in the diff and
  restored before the commit.
- **An ignored file "passes" Prettier without being read:** with ignored files
  use `pnpm run format`, or pass `--ignore-path .prettierignore`.
- **A break-on-purpose leaves the file broken if its backup fails:** restore
  with `git restore <file>` when the file has nothing else uncommitted, and
  check `git diff` after.
- **`package.json` stops parsing after deleting the last script:** the comma of
  the line above stays. Check it with `node -e "JSON.parse(...)"`.

## Blocked

- **❓ 5 and 6 (opencode 2.4.x: new tools denied, Context7 on the new MCP
  protocol)** need opencode upgraded, and the AI installs nothing (rule 4). The
  owner upgrades with the standalone installer, never `npm i -g`; then
  `opencode debug agents` is compared with
  `.local/opencode-debug-agents-2.2.5.json`. **Measured after the install at the
  end**: opencode has to read the real installed agents, and the final ones.
- **Phase 4, checks left open.**
  - ❓ That opencode V2 stores `request.body` without sending it was read at
    `v2.4.5` in an earlier session; it was not re-measured when phase 4 was
    applied. `ADR-pending:no-temperature` rests on it.
  - ❓ Context7 on the three machines is taken from the plan, and Ubuntu's
    `opencode.json` was never read. With an `ask` or `deny` on
    `external_directory` there, the commands that run as `build` stop to ask,
    and nothing warns any more. On Ubuntu:
    `grep -n external_directory ~/.config/opencode/opencode.json` and
    `grep -n -i context7 ~/.config/opencode/opencode.json ~/.claude.json`.
- **❓ autoskills and `CLAUDE.md`:** its documentation says it writes an
  `<!-- autoskills:start/end -->` block into `CLAUDE.md`, which in a harnessed
  project is a pointer. Not checked on a real project (`.local/phase8-sweep.md`
  § 11.7).
