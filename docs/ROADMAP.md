# ROADMAP — reducing the harness

> **What it answers:** in what order the work happens, and why that order. ·
> **Who reads it:** whoever opens or closes a phase, **not every session**. ·
> **How it is pruned:** on closing a phase, its detail collapses to a result
> plus a pointer.

🔴 **Temporary, branch-only:** deleted before the merge into `main`, together
with [`SESSION.md`](./SESSION.md). The analysis behind each phase is in the
git-ignored `docs/reduction-PLAN.md` (section in brackets).

## Phases

| Phase | What it produces                                                                | Depends on |
| ----- | ------------------------------------------------------------------------------- | ---------- |
| 1     | `vocabulary-guard` gone (Paso 1)                                                | —          |
| 2     | `uninstall` folded into `--remove` (Paso 2, § 8.2 item 4)                       | —          |
| 3     | Old marks, `layer2` and `marks-guard` gone (Paso 4, § 8.1–8.2) — ✅ closed      | 2          |
| 4     | `sync-global` without its five notices and `temperature` (§ 4.1) — ✅ closed    | 2          |
| 5     | `foundations` and the formatter trimmed (§ 4.5, § 4.3) — ✅ closed              | —          |
| 6     | `/init-project`, `/propagate` and the `security` agent (§ 8, § 9.1) — ✅ closed | 3          |
| 7     | `layer1.md`: § 9.3 indentation, the Node-only line, rule 16 — ✅ closed         | 1–6        |
| 8     | Layer 1 refreshed in every project (Paso 3, the sweep) — ✅ closed              | 7          |
| 9     | README corrected (§ 9.7) — ✅ closed; these two files go at the merge           | 1–8        |

**Why this order.** 3 after 2: `lib/uninstall.mjs`, which 2 deletes, uses the
mark families 3 trims. 4 after 2: both edit `sync-global`. 7 and 8 last among
the code: the sweep writes into every project, so `layer1.md` changes once.

**Off the order, per machine:** upgrading opencode (§ 6, unblocks ❓ 5–6). It
does not touch this repo.

---

## Phase 1 — `vocabulary-guard` ✅ closed

Guard and its test deleted, `verify` without it. ADR-040 (proposed).

## Phase 2 — `uninstall` → `--remove` ✅ closed

`propagate --remove` and `sync:global --remove` replace `uninstall`, which is
gone with its tests. `ADR-pending:remove-flag` (proposed).

## Phase 5 — `foundations` and the formatter ✅ closed

Done in `refactor/reduce-foundations`, merged here: the `pnpm`-without-`run`
check gone (`ADR-pending:pnpm-short-form`), and the layer 1 block formatted
without the destination's plugins (`5913465`).

## Phase 4 — `sync-global` and `temperature` ✅ closed

Done in `refactor/reduce-sync-global`, merged here (`3705edc`). `temperature` is
gone from the four agents and from `lib/dialects.mjs`
(`ADR-pending:no-temperature`). `sync-global` lost its notices about the root
`CLAUDE.md`, about opencode's `external_directory` rule, V1 and V2
(`ADR-pending:no-permission-notice`), and about Context7
(`ADR-pending:no-context7-notice`). `opencodeMemory` stays.
`git diff --shortstat 6f5d30c 3e9af6a`: 480 lines out, 77 in; `sync-global` from
830 to 667.

## Phase 3 — old marks, `layer2`, `marks-guard` ✅ closed

Only English `layer1` marks are read; the `layer2` pass and `marks-guard` are
gone, and this repo's own `layer2` block was taken out by hand
(`b0e3ee8`…`f8edd84`). `ADR-pending:english-marks-only` (proposed). A dry
`propagate` over the 18 projects gave the same output before and after.

**Left open from its list:** simplifying `readTextsIn`, done in phase 6.
`tests/bin/sync-global.test.mjs` still names `reglas:inicio` (line 134) and a
`layer2` folder (line 413): harmless, and left to phase 4's branch, which owns
that file.

## Phase 6 — `/init-project`, `/propagate`, the agents ✅ closed

`9d7de3a`…`374cf53`. `/init-project` asks three questions at most and no longer
asks for the `Areas:` list; `security` proposes it whole when it is missing
(`ADR-pending:no-areas-question`). `/propagate` lost the language step and lists
foundations with a dry `init-project`. `readTextsIn` is a plain workflow reader.
`tester` needed nothing: `pnpm verify*` left it in phase 5 (`f31a793`). Dry
`init-project` and `propagate` over 17 local clones: identical output before and
after.

## Phase 7 — `layer1.md` ✅ closed

`36b9d06`…`1d8e818`. The notes of rules 10 and 16 are indented under their rule,
and `## The environment` opens with a line limiting it to repos with Node code
(`ADR-pending:environment-node-only`, revising ADR-030). The harness's own
`AGENTS.md` block was copied by hand, and its reading list now counts three
questions, not two. Added by the owner: rule 16 says the developer runs
`npx autoskills` and that `.claude/` and `.agents/` stay git-ignored; the lock,
its `init-project` warning and its guide section are gone
(`ADR-pending:skills-autoskills-only`, revising ADR-005 and the lock sentence of
ADR-008).

## Phase 8 — the sweep ✅ closed

2026-12-06. Rehearsed first on `git clone --local` copies, then
`propagate --apply` over the 17 git repos and the MEGA one: each `AGENTS.md`
came out byte-identical to its rehearsal copy, every hunk inside the layer 1
block — +11 −10 in 17, +16 −12 in the one with a refresh pending. One commit per
git repo, `AGENTS.md` only; none pushed. A dry `propagate` afterwards: 18
already current.

## Phase 9 — the README ✅ closed

`d4b8883`. No rewrite was needed: the passages § 9.7 named had gone in phases 2
and 3. Checked claim by claim against the code, three fixes: a `README` mould
that does not exist, «pnpm, never npm» limited to Node repos, and the
`/init-project` guides named under `reference/`. Deleting these two files moved
to the merge preparation: `SESSION.md` still holds what waits on the owner.
