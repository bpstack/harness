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

| What                     | Where                                                                       |
| ------------------------ | --------------------------------------------------------------------------- |
| Reduction of the harness | branch `refactor/reduce-harness`, phases in `ROADMAP.md`; 1, 2, 3, 5 closed |
| Phase 4 (§ 4.1)          | **in parallel**, branch `refactor/reduce-sync-global`, see below            |
| Detailed plan            | `docs/reduction-PLAN.md` — git-ignored, see «Watch out» below               |
| Pending checks           | ❓ 1–6 at the top of the plan; 5 and 6 are blocked, see below               |

## ⚠️ Start here

1. **Phase 6 of the roadmap — `/init-project`, `/propagate` and the `security`
   agent** (plan § 8, § 9.1). Its dependency, phase 3, is closed. Measure first,
   propose file by file and **stop for the owner's go-ahead** before editing. It
   also carries the `readTextsIn` simplification left open by phase 3.
2. **Stay out of phase 4's files.** Not `bin/sync-global.mjs`,
   `lib/dialects.mjs`, `tests/bin/sync-global.test.mjs`, nor the `temperature`
   of the agents. 🔴 **Phase 6 edits `agents/security.md`, whose `temperature`
   is phase 4's:** tell the owner before touching that file, or wait for phase 4
   to merge here.

## The parallel branch

- **Phase 4 (§ 4.1, `sync-global`)** runs on `refactor/reduce-sync-global`, in
  the worktree `../harness-foundations` beside this clone.
- **This branch merges it**, as it did with `refactor/reduce-foundations`: when
  it finishes, `git merge --no-ff refactor/reduce-sync-global` here, then
  `pnpm run verify`.
- **New ADRs go to `docs/DECISIONS-pending.md`**, never numbered into
  `DECISIONS.md`: both branches write decisions at once. Each entry is
  `ADR-pending:<slug>`, and anything that cites it uses that name.
- 🔴 **Do not delete the worktree `../harness-foundations`**: the other branch
  lives there. The branch `refactor/reduce-foundations` **can** be deleted — it
  is merged here whole.

## Delegating to opencode

The owner's instruction: whatever can be delegated goes to **opencode with Qwen
3.8 Flash**, and it reports in a Markdown file that is checked here and then
deleted.

- **Model:** `opencode-go/qwen3.8-flash` (from `opencode models`, 2026-12-06).
- **How:** from the repo root, with the prompt in a file under
  `.local/reports/`,
  `opencode run -m opencode-go/qwen3.8-flash --title "<task>" "$(cat <prompt-file>)" < /dev/null`.
  **Without `< /dev/null` it waits on stdin and never starts.** No `--auto`: it
  approves every permission not explicitly denied. A measuring task took about
  13 minutes: give it a `timeout` of 15 or more.
- **What is delegated:** measuring and gathering — `grep` sweeps, line counts,
  who imports or names a file — read-only, in this repo or in the harnessed
  projects; and first drafts of small text fixes.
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

- **Four ADRs are `🔶 proposed`:** ADR-040 in `DECISIONS.md`, and
  `ADR-pending:pnpm-short-form`, `ADR-pending:remove-flag` and
  `ADR-pending:english-marks-only` in `DECISIONS-pending.md`. Only the owner
  accepts them.
- **The 14 retired marks** (`reglas:inicio`, `reparaciones:inicio/fin`) left in
  8 projects are plain text now: deleting them by hand is optional, and the
  owner's.
- **The Qwen reports** of phase 2 are still in `.local/reports/`: delete them or
  keep them, the owner's call.
- **The push, with its PR.** CI runs only on pushes to `main` and on pull
  requests: nothing on this branch has been verified by CI yet.
- **Before the merge into `main`:** give each pending ADR the next free number,
  move it to `DECISIONS.md`, fix what `git grep ADR-pending` finds, delete
  `DECISIONS-pending.md`, and delete this file and `ROADMAP.md`.

## Watch out for this

- **The plan is not on other machines:** `docs/reduction-PLAN.md` is
  git-ignored, so it exists only where it was written. Elsewhere, `ROADMAP.md`
  is the only guide.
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
  `.local/opencode-debug-agents-2.2.5.json`.
