# SESSION — where we left off

> **What it answers:** where we left off and what to do next. · **Who reads
> it:** whoever picks the work back up. · **How it is pruned:** it is
> **overwritten** — git keeps the history (`git log -p docs/SESSION.md`).

Whatever does not belong here is either a decision (move it to `DECISIONS.md`),
a finding (give it its own file), or noise (delete it).

**Last updated:** 2026-12-30 · main PC

---

## State

**opencode 2.7.0 was reviewed against this harness and is not installed.** It is
compatible and asks for no code change here. The owner decided on 2026-12-30 to
**wait for the first release that ships the fix for
[#77309](https://github.com/anomalyco/opencode/issues/77309)**: that bug can
hold back a subagent's report for good, and the six commands run as subagents in
opencode (`subagent: true`). The version in use stays 2.4.5.

## ⚠️ Start here

### 1. Is the release out?

The fix is PR [#77312](https://github.com/anomalyco/opencode/pull/77312), merged
into `dev` on 2026-12-30, one day after 2.7.0 was published.

```bash
gh release list -R anomalyco/opencode -L 10 --exclude-pre-releases
gh api repos/anomalyco/opencode/compare/656bd9ea8a6999afca840f9c10939559e63316c2...v<version> -q .status
```

`ahead` or `identical` means the release has it; `diverged` means it does not,
unless it was ported separately — look for `77312` in the release notes. Checked
on 2026-12-30: 2.7.0 gives `diverged`, and a fix it does ship gives `ahead`.

Then let that release turn **seven days old**, read the notes from 2.7.0 up to
it, and look again at the issues below.

### 2. Upgrade, one machine at a time

1. Save the output of `opencode debug agents`.
2. Close opencode, run `opencode service stop`, and **copy its data directory**
   (`~/.local/share/opencode`). Database migrations only go forward: nine new
   ones between 2.4.5 and 2.7.0. The copy holds credentials; it stays local.
3. `opencode upgrade <version> --method curl`, always with the version written:
   without it, the latest is installed whatever its age.
4. `opencode service restart`, then compare `opencode debug agents` with the
   saved output. Expected, read in the source:
   - `security` — **no difference**. If there is one, stop.
   - `explore` — gains `execute` as `allow`.
   - `general` — loses the deny on `subagent`.
   - `plan` — gains a deny on `opencode_api`.
5. Try it for real: a Context7 query from `security`, and `/before-commit` in a
   project, waiting for its report to arrive.
6. **Overwrite this file the same day**: the installed version, what the real
   run confirmed or contradicted of the review below, and what is left. The
   upgrade is not done until then.

## The 2.7.0 review

**How:** the V2 docs; the 2.7.0 notes in full, and for 2.4.6 to 2.6.7 the
highlights, the upgrade notes and whatever touched permissions, agents,
commands, MCP or instructions; the source at the `v2.4.5` and `v2.7.0` tags; the
open issues. ❓ **2.7.0 itself was never run**: this is read, not tried.

### What changes

- **`webfetch` is no longer a tool**; it is `fetch()` inside `execute`, still
  gated by the `webfetch` permission. `security` denies both. The main agent
  gets raw HTML instead of Markdown, which costs context
  ([#77161](https://github.com/anomalyco/opencode/issues/77161)).
- **A new `opencode_api` permission.** `security` denies it with no change here:
  its rules open with a deny-all (ADR-039), which is what that decision was for.
- **`experimental_image_generate` is now `generate_image`.** Denied all the
  same, but the tests still probe the old name.
- **Subagents nest two levels deep, not one** (since 2.6.0). A command can now
  launch `security` or `general` itself, which may raise the cost.
  `experimental.subagent_depth` sets the limit.
- **A subagent waits for its background work before reporting.** This is the
  change that brought #77309.

### What does not

- **Context7 in `security`:** with `execute` denied, its tools are offered
  directly. The logic is the same in both tags.
- **The format** `lib/dialects.mjs` writes for agents and commands.
- **`~/.claude/CLAUDE.md`** is still read, and only once even if `instructions`
  also lists it: files are keyed by path.

### Risks, as of 2026-12-30

| Issue                                                        | What happens                                                                    | Status                           |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------- | -------------------------------- |
| [#77309](https://github.com/anomalyco/opencode/issues/77309) | An unread notice in an idle descendant holds back a subagent's reports          | Fixed in `dev`, not released     |
| [#77198](https://github.com/anomalyco/opencode/issues/77198) | With two background subagents, the first report never arrives (seen on Windows) | Open, not reproduced on Linux    |
| [#77534](https://github.com/anomalyco/opencode/issues/77534) | `opencode run` can lose the last reply and still exit 0                         | Open                             |
| [#77479](https://github.com/anomalyco/opencode/issues/77479) | `mcp list` can show an error for a server that works                            | Open: trust a real query instead |
| [#77513](https://github.com/anomalyco/opencode/issues/77513) | Outside a git repo, memory grows with every step                                | Open: work inside a repo         |

**Set aside: 2.6.7.** Old enough, keeps `webfetch`, and #77309 does no harm
there. Nothing is urgent, and it would mean upgrading twice.

## Left to do here

- **`tests/lib/dialects.test.mjs`:** probe `generate_image` instead of the old
  name, and add `opencode_api`. Both already resolve to deny with today's rules,
  so this does not block the upgrade.
- **The `git diff *` allow in `agents/security.md` is wider than it looks:** it
  also matches `--output=<file>`, a `>` redirection and `--no-index` on a file
  outside git. It is there on 2.4.5 too, and upgrading does not close it.
