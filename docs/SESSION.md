# SESSION — where we left off

> **What it answers:** where we left off and what to do next. · **Who reads
> it:** whoever picks the work back up. · **How it is pruned:** it is
> **overwritten** — git keeps the history (`git log -p docs/SESSION.md`).

**Last updated:** 2026-12-16 · main machine

---

## State

| Branch                                | What it holds                                            |
| ------------------------------------- | -------------------------------------------------------- |
| `refactor/remove-delegation-agents`   | **This work.** Implemented and tested; not pushed        |
| `refactor/subagents-when-to-delegate` | Superseded attempt, never pushed. Delete after the merge |

**Decided by the owner on 2026-12-16:** `architect`, `reviewer` and `tester`
leave the harness, and layer 1 rule 18 goes with them. `security` stays. The
measurement and the reasons are in ADR-051.

**Done, each with `pnpm run verify` green and the private names list loaded:**
ADR-051 🔶 (`e8b04f7`); rule 18 out of `layer1.md` and this repo's block
(`0cbee54`); the three agents deleted and the two tests that read `reviewer`
pointed at `security` (`bb8da29`); README (`3eaaef9`).

**Tested on 2026-12-16, in temporary folders only** — the literal output and the
script that repeats it are in the owner's private plan:

- `sync:global --opencode`: `main` applied, then this branch in a dry run —
  exactly the three agents in both dialects under "to DELETE", nothing to write;
  applied, only `security.md` is left on each side.
- `init --apply` into an empty repo: the block ends at rule 17 and names none of
  the three.
- `propagate` on a clone of `vibes-hoteles`: the diff is the six lines of rule
  18 and nothing else; its own prose naming `architect` stays untouched.

## ⚠️ Start here

1. **Ask the owner for the push and the PR.** Nothing else is pending in the
   code.
2. With the go-ahead: **delete this file** in its own commit (`AGENTS.md` says
   the repo has no `SESSION.md`, so `main` must never carry it), `verify` green,
   push the branch, open the PR. CI runs on Linux.
3. Merge only with the owner's go-ahead. After it, the per-machine steps are in
   the owner's private plan: deploy on the three machines, `propagate` to the
   harnessed projects, ADR-051 to ✅, delete the superseded branch.

## Watch out for this

- This file is public: no machine paths, no private names — `pnpm run leaks`
  catches them.
- The branch exists only on the main machine until it is pushed.
