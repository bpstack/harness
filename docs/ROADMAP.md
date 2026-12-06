# ROADMAP — reducing the harness

> **What it answers:** in what order the work happens, and why that order. ·
> **Who reads it:** whoever opens or closes a phase, **not every session**. ·
> **How it is pruned:** on closing a phase, its detail collapses to a result
> plus a pointer.

🔴 **Temporary, branch-only:** deleted before the merge into `main`, together
with [`SESSION.md`](./SESSION.md). The analysis behind each phase is in the
git-ignored `docs/reduction-PLAN.md` (section in brackets).

## Phases

| Phase | What it produces                                                                   | Depends on |
| ----- | ---------------------------------------------------------------------------------- | ---------- |
| 1     | `vocabulary-guard` gone (Paso 1)                                                   | —          |
| 2     | `uninstall` folded into `--remove` (Paso 2, § 8.2 item 4)                          | —          |
| 3     | Old marks, `layer2` and `marks-guard` gone (Paso 4, § 8.1–8.2)                     | 2          |
| 4     | `sync-global` without its five notices and `temperature` (§ 4.1)                   | 2          |
| 5     | `foundations` without the `pnpm`-without-`run` check; `plugins: []` (§ 4.5, § 4.3) | —          |
| 6     | `/init-project`, `/propagate`, agents and templates trimmed (§ 8, § 9)             | 3          |
| 7     | `layer1.md`: § 9.3 indentation and the Node-only line (Paso 3)                     | 1–6        |
| 8     | Layer 1 refreshed in every project (Paso 3, the sweep)                             | 7          |
| 9     | README rewritten (§ 9.7), then these two files deleted                             | 1–8        |

**Why this order.** 3 after 2: `lib/uninstall.mjs`, which 2 deletes, uses the
mark families 3 trims. 4 after 2: both edit `sync-global`. 7 and 8 last among
the code: the sweep writes into every project, so `layer1.md` changes once.

**Off the order, per machine:** upgrading opencode (§ 6, unblocks ❓ 5–6) and
Markdown formatting in the tools (§ 7.1, ❓ 1–4). Neither touches this repo.

---

## Phase 1 — `vocabulary-guard` ✅ closed

Guard and its test deleted, `verify` without it. ADR-040 (proposed).

## Phase 2 — `uninstall` → `--remove` ← **current**

- [ ] Re-measure the dependencies of `bin/uninstall.mjs` and `lib/uninstall.mjs`
      — _delegable; produces the file-by-file proposal_
- [ ] Owner's go-ahead on the proposal
- [ ] `sync:global --dest D --remove [--apply]`, with its tests ported
- [ ] `propagate <repos> --remove [--apply]`, with its tests ported
- [ ] Drop `uninstall`: script, files, the `MOULD_HOMES` tests
- [ ] README, `AGENTS.md` commands, `commands/propagate.md` name `--remove`
- [ ] ADR revising ADR-019
- [ ] Break it on purpose: hand-edit text outside the marks in a copy, see
      `REFUSED`

## Phase 3 — old marks, `layer2`, `marks-guard`

Not started. `LEGACY`, `RETIRED` and the Spanish reader leave `lib/marks.mjs`;
`marks-guard` is deleted. Dry `propagate` over every project, before and after,
must agree.
