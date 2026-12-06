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
| Reduction of the harness | branch `refactor/reduce-harness`, phases in `ROADMAP.md`; 1 to 9 closed     |
| Commits                  | none pushed, no upstream; count them with `git rev-list --count main..HEAD` |
| Detailed plan            | `docs/reduction-PLAN.md` — git-ignored, holds ❓ 5–6                        |
| Phase 8's leftovers      | `.local/phase8-sweep.md` — git-ignored, names the projects                  |
| Pending checks           | ❓ 5–6 at the top of the plan, and phase 4's, in «Blocked» below            |

`pnpm run verify` green at the close: 236 tests, the leak guard with the name
list loaded.

## ⚠️ Start here

### The merge preparation

Every phase is closed. What is left is under «Waiting on the owner»: the ADRs,
the push with its PR, and the merge preparation itself.

🔴 **Nothing is installed on any machine until the reduction ends.** Until then
`sync-global` runs only with `--dest` in a scratch folder, and `propagate` and
`init-project` only on `git clone --local` copies (plan § 2). What is installed
today is behind but harmless: two report notes the code no longer prints, and a
`temperature` neither tool applies. `sync:check` reports it drifted until the
install. Besides, `sync-global` reads the working tree, so a deploy while a
session has files half edited would ship them half edited.

## What phases 8 and 9 did

Phase 9: the README corrected in `d4b8883`, no rewrite needed.

Phase 8, detail in `ROADMAP.md`: Layer 1 refreshed in the 17 git repos and the
MEGA one; one local commit per git repo, `AGENTS.md` only, **none pushed** —
each is one ahead of its upstream, and two have none. The auto mode refused the
`--apply` against real repos: the owner ran it with `!`.

**Cleaned at the close, by the owner's word:** the rehearsal clones, phase 2's
Qwen reports, the worktree `../harness-foundations` and the merged branches
`refactor/reduce-foundations` and `refactor/reduce-sync-global`. Phase 4 lives
on here as `3705edc`. `.local/phase8-sweep.md` was cut down to the owner's
leftovers.

## ADRs

**New ADRs still go to `docs/DECISIONS-pending.md`** as `ADR-pending:<slug>`,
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
  projects; and first drafts of small text fixes. Phase 8's rehearsal was
  delegated this way: about 15 minutes, and every figure reproduced here.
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

- **Ten ADRs are `🔶 proposed`:** ADR-040 in `DECISIONS.md`, and in
  `DECISIONS-pending.md` `ADR-pending:pnpm-short-form`, `remove-flag`,
  `english-marks-only`, `no-temperature`, `no-permission-notice`,
  `no-context7-notice`, `no-areas-question`, `environment-node-only` and
  `skills-autoskills-only`. Only the owner accepts them.
- **The 14 retired marks** (`reglas:inicio`, `reparaciones:inicio/fin`) left in
  8 projects are plain text now: deleting them by hand is optional, and the
  owner's.
- **Phase 8's leftovers in the projects**, listed in `.local/phase8-sweep.md`
  (deleted when it is empty): the push of the 17 sweep commits, repo by repo;
  two repos cite rule 16 for the lock, which it no longer mentions; exceptions
  and `.gitignore` lines the new layer 1 makes unneeded. Their prose: pointed
  out, never edited by the agent.
- **The push, with its PR.** CI runs only on pushes to `main` and on pull
  requests: nothing on this branch has been verified by CI yet.
- **Before the merge into `main`:** give each pending ADR the next free number,
  move it to `DECISIONS.md`, fix what `git grep ADR-pending` finds, delete
  `DECISIONS-pending.md`, and delete this file and `ROADMAP.md`. Then **the one
  install**, on each of the three machines:
  `pnpm run sync:global --dest <home>`, dry first, then `--apply`; and
  `sync:check` clean after it.

## Watch out for this

- **Never write a script with backticks inside a double-quoted `node -e`:** bash
  runs every backticked span as a command. On 2026-12-06 that garbled this file;
  every span failed on its trailing backslash, and `git restore` brought it
  back. Write the text to a file and splice it in instead.
- **The auto mode refuses writes into other repos** (`propagate --apply` on real
  projects); local commits there passed. Hand the command to the owner to run
  with `!`.
- **The plan is not on other machines:** `docs/reduction-PLAN.md` is
  git-ignored, so it exists only where it was written — and so does
  `.local/phase8-sweep.md`: **phase 8's leftovers are read on the main PC.**
  Elsewhere, `ROADMAP.md` is the only guide.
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
