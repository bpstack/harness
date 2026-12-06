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
| Reduction of the harness | branch `refactor/reduce-harness`, phases in `ROADMAP.md`; 1 to 6 closed |
| Phase 4                  | merged here from `refactor/reduce-sync-global` (`3705edc`)              |
| Detailed plan            | `docs/reduction-PLAN.md` — git-ignored, see «Watch out» below           |
| Pending checks           | ❓ 1–6 at the top of the plan, and phase 4's, in «Blocked» below        |

## ⚠️ Start here — two sessions, two kinds of work

**Session A — the repo: phase 7.** `layer1.md` (ROADMAP). Before it, the two § 9
fixes the plan accepted and no ROADMAP row holds: `gitignore.md` (§ 9.4: the
sentence said twice, the three-part header) and `templates/README.md` (§ 9.5:
the false «updated by the harness»); § 10.3 puts them before `layer1.md`. Ask
the owner whether they open phase 7 or go on their own. Measure first, propose
file by file and **stop for the owner's go-ahead** before editing. **The only
session that commits on this branch.**

**Session B — the machines, no commits.** ❓ 1–4 (plan § 7, § 7.1): the Markdown
formatting hooks. ❓ 3 is a read of the hooks reference; 1, 2 and 4 are measured
on each machine. They are each machine's configuration and do not depend on
installing the harness. ❓ 5–6 wait for the end (see «Blocked»).

🔴 **Nothing is installed on any machine until the reduction ends.** Phase 6
changes again what `sync-global` installs, so installing now means installing
twice. Until then `sync-global` runs only with `--dest` in a scratch folder, and
`propagate` and `init-project` only on `git clone --local` copies (plan § 2).
What is installed today is behind but harmless: two report notes the code no
longer prints, and a `temperature` neither tool applies. `sync:check` reports it
drifted until the install. Besides, `sync-global` reads the working tree, so a
deploy while session A has files half edited would ship them half edited.

Session B proposes; **the owner installs and configures** (rule 4). It writes
its results only in the ❓ table at the top of the plan and in its § 6 and § 7,
which session A does not touch, and never in this file: session A records them
when it next closes a task.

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

- **Eight ADRs are `🔶 proposed`:** ADR-040 in `DECISIONS.md`, and in
  `DECISIONS-pending.md` `ADR-pending:pnpm-short-form`, `remove-flag`,
  `english-marks-only`, `no-temperature`, `no-permission-notice`,
  `no-context7-notice` and `no-areas-question`. Only the owner accepts them.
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
  git-ignored, so it exists only where it was written. Elsewhere, `ROADMAP.md`
  is the only guide.
- **A figure handed over by another session is measured again.** Phase 4's
  hand-over gave «484 out, 68 in»; `git diff --shortstat` gave 480 and 77, after
  two later commits.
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
