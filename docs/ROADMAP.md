# ROADMAP — reducing the harness

> **What it answers:** in what order the work happens, and why that order. ·
> **Who reads it:** whoever opens or closes a phase, **not every session**. ·
> **How it is pruned:** on closing a phase, its detail collapses to a result
> plus a pointer.

🔴 **Temporary, branch-only:** deleted before the merge into `main`, together
with [`SESSION.md`](./SESSION.md). The analysis behind each phase is in the
git-ignored `docs/reduction-PLAN.md` (section in brackets).

## Phases

| Phase | What it produces                                                    | Depends on |
| ----- | ------------------------------------------------------------------- | ---------- |
| 1     | `vocabulary-guard` gone (Paso 1)                                    | —          |
| 2     | `uninstall` folded into `--remove` (Paso 2, § 8.2 item 4)           | —          |
| 3     | Old marks, `layer2` and `marks-guard` gone (Paso 4, § 8.1–8.2)      | 2          |
| 4     | `sync-global` without its five notices and `temperature` (§ 4.1)    | 2          |
| 5     | `foundations` and the formatter trimmed (§ 4.5, § 4.3) — ✅ closed  | —          |
| 6     | `/init-project`, `/propagate` and the `security` agent (§ 8, § 9.1) | 3          |
| 7     | `layer1.md`: § 9.3 indentation and the Node-only line (Paso 3)      | 1–6        |
| 8     | Layer 1 refreshed in every project (Paso 3, the sweep)              | 7          |
| 9     | README rewritten (§ 9.7), then these two files deleted              | 1–8        |

**Why this order.** 3 after 2: `lib/uninstall.mjs`, which 2 deletes, uses the
mark families 3 trims. 4 after 2: both edit `sync-global`. 7 and 8 last among
the code: the sweep writes into every project, so `layer1.md` changes once.

**Off the order, per machine:** upgrading opencode (§ 6, unblocks ❓ 5–6) and
Markdown formatting in the tools (§ 7.1, ❓ 1–4). Neither touches this repo.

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

## Phase 3 — old marks, `layer2`, `marks-guard` ← **current**

- [ ] Re-measure (plan «Paso 4»): Spanish marks, `layer2` and retired families
      in every project — _delegable_
- [ ] 🔴 **This repo's own `AGENTS.md` carries a `layer2` block** («No stack
      module»), which the plan did not count. It is taken out by hand: nothing
      propagates into the harness itself
- [ ] Propose file by file; owner's go-ahead
- [ ] `lib/marks.mjs` without `LEGACY`, `RETIRED`, `inicio|fin`, `language`
- [ ] `propagate`, `init-project` without the `layer2` pass and `migrates`; in
      `init-project`, `readTextsIn` now only reads workflows — simplify it
- [ ] `marks-guard` deleted, with its script and its link in `verify`
- [ ] The two command notes (§ 8.1, § 8.2) and the README line
- [ ] ADR revising ADR-014 and item 3 of ADR-031
- [ ] Dry `propagate` over every project, before and after: same result
