# DECISIONS — pending a number

> **What it answers:** which decisions of the reduction work are written but not
> yet numbered. · **Who reads it:** whoever merges the reduction branches into
> `main`. · **How it is pruned:** at that merge each entry takes the next free
> number and moves to [`DECISIONS.md`](./DECISIONS.md), and this file is
> deleted.

Two branches write decisions at the same time, so a number taken on one can be
taken on the other. An entry here carries a name, not a number:
`ADR-pending:<slug>`. Wherever it is cited — another ADR, a code comment — the
citation uses that name and is updated when the number is given:
`git grep ADR-pending` finds them all.

---

## ADR-pending:pnpm-short-form — `foundations` no longer looks for `pnpm <script>` without `run`

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** The check that swept workflows and Markdown for the short form
  `pnpm <script>` is deleted from `lib/foundations.mjs`, with its tests, and
  `init-project` no longer reads those files for it. `foundations` runs ten
  checks instead of eleven. This revises ADR-018; ADR-012 — write
  `pnpm run verify`, never the short form — stands unchanged.
- **Reason:** What it prevented is real but narrow: the short form exits 0 on a
  missing script only on Windows, and only when the name collides with a `cmd`
  builtin; on the Linux runner it does not happen. The trap is already written
  where it is read, in `reference/traps.md`. Against that, it was nearly half
  the file — `git diff --stat` on its removal: 353 lines out across code and
  tests — and it was noisy: an `init-project` run on a real project on
  2026-12-06 produced one warning several hundred characters long quoting
  sentences of its `docs/DECISIONS.md`, because any span between backticks
  counted as code.
- **Rejected:** keeping it only for workflows and the `scripts` of
  `package.json`, without reading prose (about 40 lines) — smaller, but still
  code watching a case that `traps.md` and ADR-012 already cover.
