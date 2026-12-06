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
  tests — and it was noisy, because any span between backticks counted as code.
  Measured 2026-12-06 by running it, as it stood on `main`, over the 23
  harnessed projects on the main PC: it warned in 15, with 164 lines, and each
  warning ran from 284 to 1,596 characters — the longest quoting two whole
  paragraphs of a project's `docs/DECISIONS.md`. Its loud tier, the names that
  can go green on Windows, held 22 of those lines: 18 sentences or comments, 3
  commands in fenced blocks, and 1 workflow step, on `ubuntu-latest`, where the
  short form does not bite.
- **Rejected:** keeping it only for workflows and the `scripts` of
  `package.json`, without reading prose (about 40 lines) — smaller, but still
  code watching a case that `traps.md` and ADR-012 already cover.

## ADR-pending:remove-flag — Taking the harness out is `--remove` on the two commands that put it in

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** `uninstall` is deleted. `propagate --remove` takes the layer 1
  block out of a project's `AGENTS.md`, with the same check on the real file
  that guards an update, and without the package-manager filter: a repo that
  moved to another manager can still be cleaned. `sync-global --dest D --remove`
  takes out the marked agents and commands of both tools, the `reference/` files
  this clone ships when the install seal is there, the seal last, and the
  folders left empty. Both are dry run by default. `AGENTS.md` and `CLAUDE.md`
  are never deleted. This revises ADR-019; what it promised stands.
- **Reason:** Measured 2026-12-06: `uninstall` was 840 lines of code and tests,
  and each of its parts already existed in the two commands — the removal of a
  block in `lib/marks.mjs`, the check outside the marks in `lib/propagate.mjs`,
  the managed folders and the marked files in `sync-global`. Its one piece of
  its own, naming the files seeded from a mould, had removed nothing since the
  `rules` family was retired (2026-09-17).
- **Rejected:** keeping a separate command as a thin wrapper over the two — a
  third entry point to document for no behaviour of its own.

## ADR-pending:english-marks-only — The marks are read in English only, `layer1` the one family, and `marks-guard` goes

- **Status:** 🔶 proposed (2026-12-06)
- **Decision:** `lib/marks.mjs` reads one family, `layer1`, with `start` and
  `end`. The Spanish keys (`capa1`, `capa2`), the `inicio`/`fin` delimiters, the
  `layer2` family and the list of retired families (`rules`/`reglas`,
  `repairs`/`reparaciones`) are no longer read. `propagate` and `init-project`
  lose the pass that removed a `layer2` block and the note that reported a
  migration from Spanish. `marks-guard` is deleted, with its test, its script
  and its link in `verify`. This revises ADR-014 — the grammar stays, one
  language instead of two — and item 3 of ADR-031.
- **Reason:** Measured 2026-12-06 over the 18 harnessed projects and this repo:
  no Spanish key outside this repo's test fixtures, and `layer2` only in this
  repo's own `AGENTS.md`, taken out by hand. The retired marks still in 14 files
  of 8 projects (`reglas:inicio`, `reparaciones:inicio/fin`) were already inert
  to `propagate`; they stay as plain text, which the owner may delete. Both of
  the guard's questions — a family nobody manages, marks left in the old
  language — are closed by the same measurement, and it fell over on a broken
  symlink inside a Flutter project. A dry `propagate` over every project gave
  the same output before and after, and the one file it updates came out byte
  for byte the same.
- **Lost:** a file that still carried `capa1:inicio` would no longer be seen as
  harnessed, and `propagate` would graft a second layer 1 above it. Measured:
  none exists.
- **Rejected:** keeping the Spanish reader "just in case" — code that reads a
  format nobody writes, with tests to keep it alive; keeping only the half of
  `marks-guard` that looks for invented families — in this repo only `AGENTS.md`
  and the test fixtures carry marks.
