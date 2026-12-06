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

| What                     | Where                                                         |
| ------------------------ | ------------------------------------------------------------- |
| Reduction of the harness | branch `refactor/reduce-harness`, phases in `ROADMAP.md`      |
| Detailed plan            | `docs/reduction-PLAN.md` — git-ignored, see «Watch out» below |
| Pending checks           | ❓ 1–6 at the top of the plan; 5 and 6 are blocked, see below |

## ⚠️ Start here

1. **Phase 2 of the roadmap — `uninstall` → `--remove`.** Re-measure its
   dependencies (plan, «Paso 2») before proposing anything: the measurement is
   from 2026-12-06 and step 1 has landed since. A good first delegation (see
   below).
2. Propose the change file by file, **and stop for the owner's go-ahead** before
   editing.

## How work is split: delegating to opencode

The owner's instruction: whatever can be delegated goes to **opencode with Qwen
3.8 Flash**, and it reports in a Markdown file that is checked here and then
deleted.

- **Model:** `opencode-go/qwen3.8-flash` (from `opencode models`, 2026-12-06).
- **How:** from the repo root,
  `opencode run -m opencode-go/qwen3.8-flash --title "<task>" "<prompt>"`. No
  `--auto`: it approves every permission not explicitly denied.
- **What is delegated:** measuring and gathering — who imports or names a file,
  line counts, `grep` sweeps, listing tests that cover something — and first
  drafts of small text fixes (plan § 9).
- **What is not:** decisions, ADRs, commits, `--apply` against real projects,
  anything outside this repo, and `.env` or `.private-names`.
- **The report:** `.local/reports/<phase>-<topic>.md` (`.local` is git-ignored).
  It lists each command it ran **with its literal output**, the files it
  touched, and what it could not check.
- **Checked before use:** the commands the report names are run again here, and
  a figure that does not reproduce is not used (rule 1). **Then the report is
  deleted.**
- ❓ **First delegation:** check whether `opencode run` without `--auto` stops
  on a permission prompt. If it does, start with read-only tasks.

## Waiting on a decision

- **ADR-040** is `🔶 proposed`: only the owner moves it to accepted.
- **New ADRs go to `docs/DECISIONS-pending.md`, not to `DECISIONS.md`.** Two
  branches write decisions at once, so each entry carries a name
  (`ADR-pending:<slug>`) instead of a number, and so does every place that cites
  it. **Before the merge into `main`:** give each one the next free number, move
  it to `DECISIONS.md`, fix what `git grep ADR-pending` finds, and delete the
  file. Holds one entry today, from `refactor/reduce-foundations`:
  `ADR-pending:pnpm-short-form`, `🔶 proposed`.
- **The push.** CI runs only on pushes to `main` and on pull requests: this
  branch is not verified by CI until a PR is open.

## Watch out for this

- **The plan is not on other machines:** `docs/reduction-PLAN.md` is
  git-ignored, so it exists only where it was written. Elsewhere, `ROADMAP.md`
  is the only guide.
- **An ignored file "passes" Prettier without being read:** with ignored files
  use `pnpm run format`, or pass `--ignore-path .prettierignore`.
- **`package.json` stops parsing after deleting the last script:** the comma of
  the line above stays. Check it with `node -e "JSON.parse(...)"`.

## Blocked

- **❓ 5 and 6 (opencode 2.4.x: new tools denied, Context7 on the new MCP
  protocol)** need opencode upgraded, and the AI installs nothing (rule 4). The
  owner upgrades with the standalone installer, never `npm i -g`; then
  `opencode debug agents` is compared with
  `.local/opencode-debug-agents-2.2.5.json`.
