# SESSION — where we left off

> **What it answers:** where we left off and what to do next. · **Who reads
> it:** whoever picks the work back up. · **How it is pruned:** it is
> **overwritten** — git keeps the history (`git log -p docs/SESSION.md`).

**Last updated:** 2026-12-16 · main machine

---

## State

| Branch                                | What it holds                                               |
| ------------------------------------- | ----------------------------------------------------------- |
| `refactor/remove-delegation-agents`   | **This work.** Branched from `main`; only this file so far  |
| `refactor/subagents-when-to-delegate` | Superseded attempt, never pushed. Reused below, then delete |

**Decided by the owner on 2026-12-16:** `architect`, `reviewer` and `tester`
leave the harness, and layer 1 rule 18 ("When work is reviewed, this is the
shape") goes with them. `security` stays, unchanged.

**Why, measured on 2026-12-13** (Claude Code 2.1.346, `claude-opus-5-5` at
`high`, a clone of `7eb33de` with planted bugs, three runs per arm): the same
task in a normal session, once asked to delegate and once with the agent tool
blocked. Every run in both arms found every planted bug. Median list cost:
`reviewer` 0.300 vs 0.123 USD, `tester` 0.234 vs 0.106; median time 72 vs 29 s
and 48 vs 21 s; the ranges do not overlap. The arm without the agent did not
have the agents' prompts either, and still found everything: what is spent is
both the delegation and the prompt text. `architect` was **not** measured — it
leaves on judgment (same mechanism, generic design advice), and the ADR says so.

**Why `security` stays:** what it brings is a procedure the session does not
know on its own — read the level from `## Security` in the project's
`AGENTS.md`, and at L2/L3 open `reference/security/` (OWASP ASVS 5.0.0) and cite
requirement ids. `init-project` step 4 writes that section "in the shape the
agent reads", the README has "Security, and the ASVS behind it", and a test
requires every `reference/` entry to be named by a prompt, a rule or the README.
Without the agent the ASVS sheets would ship and nobody would open them. It was
not measured; that is a separate question, parked below.

## ⚠️ Start here

Session started from a terminal already on Node 24 (rule 9). Then, in order:

1. **ADR-051** in `docs/DECISIONS.md` (ADR-050 is reserved for work on another
   branch — skip it and say so). Start from the superseded branch's text,
   `git show refactor/subagents-when-to-delegate:docs/DECISIONS.md`, and rewrite
   the Decision: the three agents and rule 18 are removed, `security` stays (the
   reasons above), ADR-004 stands for what remains. **Lost:** `architect`'s
   design checklist, `tester`'s "environment or code?" classification, two
   read-only roles in opencode. **Not measured:** `architect`, a change too
   large for the session, opencode with other models. **Rejected:** keeping the
   agents and describing when to use them (the superseded branch) — the data
   gave no case where they found more. Status 🔶 proposed.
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

**After the merge, each with its own go-ahead:** `sync:global --apply` on the
three machines (it deletes the three deployed agents it installed); `propagate`
to the harnessed projects (drops rule 18 from their `AGENTS.md`); in
`vibes-hoteles`, the owner's delegation section still says "subagente
`architect`" — the owner rewrites it; ADR-051 to ✅ accepted; delete
`refactor/subagents-when-to-delegate`.

## Waiting on a decision

- **Measuring `security`**, parked: it needs a fixture project at L2 with a
  planted vulnerability, to see whether the session without the agent cites
  ASVS. Not part of this branch.
- **Trimming `security`'s prompt**, parked: the 2026-12-13 prompt audit flagged
  it (severity filters, a triple repetition) but it is a safety check, so it is
  only flagged, never rewritten without the owner. The severity filter is the
  part with a source: `agents/security.md:20` asks for "real, exploitable risks
  — not theoretical ones", and Anthropic's model-migration guide (bundled with
  Claude Code's `claude-api` skill) says "only report high-severity" and "be
  conservative" filters lower measured recall since Opus 4.7 — report every
  finding with its confidence and filter downstream. The same guide's
  prompt-audit keep-list says "Safety checks stay": the owner decides.
- **The six commands run as subagents in opencode**, parked: every file in
  `commands/` carries `subtask: true`, which `lib/dialects.mjs` emits only for
  opencode (`subagent: true`); in Claude Code they run in the main session. The
  model-migration guide's Opus 5 section and Claude Code's `sub-agents` and
  `best-practices` pages say a subagent re-gathers context the session already
  had and costs tokens and time. Not measured, and opencode runs other models:
  measure before changing it.

## Watch out for this

- `propagate .` answers "REFUSED … is the harness itself": expected, edit the
  block by hand (step 3).
- A frontmatter value with `: ` inside breaks YAML in Claude Code: it bit the
  superseded branch's `reviewer` description.
- `sync:global` without `--opencode` writes only the Claude Code side when no
  opencode is found: add it, or the opencode half goes unchecked.
- This file is public: no machine paths, no private names — `pnpm run leaks`
  catches them.
- The branch exists only on the main machine until it is pushed.
