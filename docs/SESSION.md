# SESSION — where we left off

> **What it answers:** where we left off and what to do next. · **Who reads
> it:** whoever picks the work back up. · **How it is pruned:** it is
> **overwritten** — git keeps the history (`git log -p docs/SESSION.md`).

**Last updated:** 2026-12-16 · main machine

---

## State

| Branch                                | What it holds                                               |
| ------------------------------------- | ----------------------------------------------------------- |
| `refactor/remove-delegation-agents`   | **This work.** ADR-051 committed; steps 2–10 to go          |
| `refactor/subagents-when-to-delegate` | Superseded attempt, never pushed. Reused below, then delete |

**Decided by the owner on 2026-12-16:** `architect`, `reviewer` and `tester`
leave the harness, and layer 1 rule 18 ("When work is reviewed, this is the
shape") goes with them. `security` stays, unchanged. The measurement and the
reasons are in ADR-051.

## ⚠️ Start here

Session started from a terminal already on Node 24 (rule 9). Then, in order:

1. ✅ **ADR-051**, 🔶 proposed (`e8b04f7`).
2. **Delete** `agents/architect.md`, `agents/reviewer.md`, `agents/tester.md`.
3. **Rule 18 out of layer 1 and of this repo's `AGENTS.md` block.**
   `git cherry-pick -n 187c088` does exactly that, then commit with a new
   message. The block is edited by hand because `propagate` refuses the harness
   itself; check it still equals what follows the `---` in `layer1.md`. It was
   the last rule, so nothing renumbers.
4. **Tests.** `tests/lib/dialects.test.mjs:280-283` reads the real
   `agents/reviewer.md` — point it at `agents/security.md`, the one left. Then
   `grep -rnE "\b(architect|reviewer|tester)\b"` outside `_archive/` and
   `node_modules/`: the `sync-global` tests use a fake `reviewer` in a temporary
   destination, which is fine, but read each hit.
5. **README.** The agents list (around line 173) and "The review shape" (around
   line 187) leave or shrink to `security`; "Security, and the ASVS behind it"
   stays. Old ADRs are not edited (rule 13), even where they name the three.
6. **This file.** `AGENTS.md` says the repo has no `SESSION.md`; delete this
   file in the last commit before the push, so `main` never carries it.
7. **Gate:** `pnpm run verify` green, with the private names list loaded.
8. **Deploy check, in a temporary folder only** — never the real `~/.claude`:
   `sync:global --dest <tmp> --opencode --apply` from `main`, then from this
   branch without `--apply`: the dry run must list the three agents under "to
   DELETE", in both dialects.
9. **`init` and `propagate`, on throwaway repos only** — never a real project.
   - `init --apply` from this branch into an empty `git init` folder: the block
     ends at rule 17 and names none of the three agents.
   - `propagate` on a `git clone` of `vibes-hoteles` (a clone carries tracked
     files only, so no `.env`). Picked because on 2026-12-16 a `propagate` dry
     run found all 17 harnessed projects current — so the only diff should be
     rule 18 — and this one has `package.json`, `## Security`, the latest
     commits, and its own prose outside the marks names `architect`. Dry run
     from this branch: the diff is rule 18 alone. Then `--apply` on the clone:
     `git diff` touches only lines inside the marks, and the `architect` mention
     is still there — `propagate` checks rule numbers cited outside the marks,
     not agent names. No project cites rule 18 outside the marks (checked the
     same day).
10. **Atomic commits, no push.** Then ask the owner for the push and the PR.

**After the merge**, each with its own go-ahead: deploy on the three machines
and `propagate` to the harnessed projects — the per-machine steps are in the
owner's private plan; ADR-051 to ✅ accepted; delete
`refactor/subagents-when-to-delegate`. What is parked (measuring and trimming
`security`, the opencode subtasks) lives in that plan too.

## Watch out for this

- `propagate .` answers "REFUSED … is the harness itself": expected, edit the
  block by hand (step 3).
- `sync:global` without `--opencode` writes only the Claude Code side when no
  opencode is found: add it, or the opencode half goes unchecked.
- This file is public: no machine paths, no private names — `pnpm run leaks`
  catches them.
- The branch exists only on the main machine until it is pushed.
