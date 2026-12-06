// What a project needs to **be able** to work, as opposed to what the generator
// writes, which is documentation of **how** it works. Layer 1 demands four of
// these things — a pinned version, a pinned package manager, LF endings and a
// CI that runs one command — and until now nothing looked at whether they were
// there. **The harness handed out the rules and never mentioned the gaps.**
//
// 🔴 **It warns, it does not install.** Writing into another repo's
// `package.json` is configuring on your own account, and that is not the
// script's to decide. Out comes a list of sentences; the decision stays with
// whoever reads them.
//
// The order matters, and it goes from most fundamental to most derived: a CI
// built on an unpinned version verifies an environment that is not yours.

// 🔴 **It declares what does NOT check, not what does.** A closed list of five
// names leaves a project whose scripts are called something else with no
// candidates at all — measured on a repo whose checks were named `check` and
// `format`: neither was on the list, and the proposal came out with no type
// checking and without the only candidate that was failing.
//
// 📐 **And the cheap mistake is one too many, not one too few.** A bad
// candidate costs **one command**: you run it, see it checks nothing, and drop
// it. A missing one costs **the whole check, forever**, and nobody finds out.
const NEVER_CHECKS = new Set([
  'dev',
  'start',
  'serve',
  'preview',
  'watch',
  'verify',
]);

// ⚠️ `format` is **not** excluded, though the name suggests it writes: it is
// often `prettier --check .`. Excluding it by its name would repeat the mistake
// in the other direction, which is why the warning prints **the command next to
// the name**: the name misleads and the command does not.

// 🔴 `build` opens the list, and that is not a detail: it is the check most
// often green and the only one that proves the project **builds**. It was
// missing from an earlier version of this list, and the tool left out the one
// thing that was passing.
const CANONICAL = ['build', 'lint', 'typecheck', 'format:check', 'test'];

// Lifecycle scripts are invoked by the package manager, not by CI: chaining
// them into `verify` would run them twice.
const isLifecycle = (name) => /^(pre|post)/.test(name);

// Anything that admits more than one version: a comparator, a caret, a tilde,
// an OR, or a space-separated set. `24.x` and a bare `24` are pins and stay
// out; `24.x.x` never appears in the wild so it is not special-cased.
const RANGE = />=|<=|[<>~^]|\|\||\s/;

// The major both pins are really talking about, so `24`, `v24.16.0`, `24.x` and
// a file that ends in CRLF all answer the same thing. Anything with no leading
// number — `lts/jod`, an empty file — answers `null` and is not compared: a
// wrong guess here would report a disagreement that does not exist.
const majorOf = (value) => {
  const match = /^v?(\d+)/.exec(String(value ?? '').trim());
  return match ? match[1] : null;
};

export function verifyCandidates(scripts = {}) {
  const all = Object.keys(scripts).filter(
    (n) => !NEVER_CHECKS.has(n) && !isLifecycle(n),
  );
  // The canonical ones first and in their order; the rest behind, alphabetical,
  // so the output does not depend on the order they sit in `package.json`.
  const canonical = CANONICAL.filter((n) => all.includes(n));
  return [...canonical, ...all.filter((n) => !canonical.includes(n)).sort()];
}

// How many things this list looks at. Reported alongside the misses so that
// "nothing missing" is a statement with a number behind it rather than a
// silence: six checks ran, six passed.
//
// 🔴 **The count comes from the checks themselves, and used to be a constant.**
// `CHECKS = 7` said seven in a repo with no `package.json`, where five of them
// cannot run at all: the report read `7 checked` having looked at two. A figure
// that does not move when the code does is not a measurement, and this one sat
// next to the misses lending them its credibility. Now every check declares
// whether it applies, so "checked" and "skipped" are counted where the decision
// is taken and cannot drift from it.
export function foundations({ pkg, ci, exists, read = () => null }) {
  const out = [];
  const scripts = pkg?.scripts ?? {};

  let checked = 0;
  let skipped = 0;
  // A check that does not apply is **not** a check that passed. Both numbers
  // travel so the report can say "5 do not apply" instead of implying seven
  // clean results.
  const check = (applies, run) => {
    if (!applies) {
      skipped += 1;
      return;
    }
    checked += 1;
    const message = run();
    if (message) out.push(message);
  };

  // `.gitattributes` — the rule that asked for it became this file. It needs no
  // manifest, so it is the one check that runs in every repo.
  check(true, () =>
    exists('.gitattributes')
      ? null
      : '`.gitattributes` is missing. Without it line endings diverge between ' +
        'machines and a diff stops meaning anything — and `.nvmrc` read as ' +
        '"24\\r" breaks both the auto-switch and the CI',
  );

  // The version pin — the rule that asked for it became this check.
  check(Boolean(pkg), () =>
    !exists('.nvmrc') && !pkg.engines?.node
      ? 'the Node version is not pinned: no `.nvmrc`, no `engines.node`'
      : null,
  );

  // 🔴 The pin again, the half that presence alone does not catch. A range
  // like `>=22.0.0` satisfies "there is an `engines.node`" and pins nothing:
  // any Node from 22 up installs clean, which is what a fleet with several
  // versions on the same machine needs a real pin to prevent. Reported twice
  // from the same generator run on 2026-09-09.
  check(Boolean(pkg), () =>
    RANGE.test(pkg.engines?.node ?? '')
      ? `\`engines.node\` is \`${pkg.engines.node}\`, a range and not a pin: ` +
        'any version it admits installs without complaint. Match it to ' +
        '`.nvmrc` — a bare major (`24`) becomes `24.x`'
      : null,
  );

  // 🔴 **Two pins that disagree are worse than one pin missing.** Each of the
  // checks above passes on its own: there is an `.nvmrc`, and `engines.node` is
  // a pin and not a range — and they can still name different majors. Nothing
  // looked at the pair, so a repo pinned to 24 for the session and to 22 for
  // the install came out clean. The session runs one, the install enforces the
  // other, and the disagreement surfaces as an unrelated failure somewhere
  // else. `engines.node` is **derived** from `.nvmrc` (`24` → `24.x`), so the
  // one that moved is the one to fix, and only the owner knows which.
  check(Boolean(pkg && exists('.nvmrc') && pkg.engines?.node), () => {
    const pinned = majorOf(read('.nvmrc'));
    const declared = majorOf(pkg.engines.node);
    return pinned && declared && pinned !== declared
      ? `\`.nvmrc\` pins Node ${pinned} and \`engines.node\` declares ` +
          `\`${pkg.engines.node}\` (${declared}): two pins that disagree. ` +
          '`engines.node` derives from `.nvmrc` — a bare major (`24`) becomes ' +
          '`24.x` — so they answer the same question with two answers, and ' +
          'which one is right is not something this can know'
      : null;
  });

  // Rule 10.
  check(Boolean(pkg), () =>
    !pkg.packageManager
      ? '`packageManager` is not in `package.json`, so the pnpm version is ' +
        'not pinned and two machines can install differently'
      : null,
  );

  // Rule 11. Every repo with dependencies sets `minimumReleaseAge` in
  // `pnpm-workspace.yaml`. It is a sweep for one key, so it is here and not in
  // the prompt: nothing reminded the agent to look, and two runs on 2026-10-18
  // never mentioned it. A key that is only commented out does not count, and
  // the value is not judged — that one is the owner's (see the trap in
  // `reference/traps.md`: it does not fail an install, it picks an older one).
  const hasDependencies = Boolean(
    pkg &&
    (Object.keys(pkg.dependencies ?? {}).length ||
      Object.keys(pkg.devDependencies ?? {}).length),
  );
  check(hasDependencies, () => {
    const workspace = read('pnpm-workspace.yaml');
    const placed = 'rule 11 puts pnpm settings in `pnpm-workspace.yaml`';
    if (workspace === null)
      return (
        '`minimumReleaseAge` is not set: there is no `pnpm-workspace.yaml`, ' +
        `and ${placed}. Every repo with dependencies sets it. The value is ` +
        "the owner's — `~/.claude/reference/traps.md` says what it does and " +
        'does not do before it is chosen'
      );
    return /^\s*minimumReleaseAge\s*:/m.test(workspace)
      ? null
      : '`minimumReleaseAge` is not set in `pnpm-workspace.yaml`, and ' +
          'every repo with dependencies sets it (rule 11). The value is the ' +
          "owner's — `~/.claude/reference/traps.md` says what it does and " +
          'does not do before it is chosen';
  });

  // 🔴 pnpm writes a placeholder when a dependency has build scripts nobody
  // approved (`esbuild: set this to true or false`) and leaves it for a human.
  // Left there it is a half-made decision: the install neither runs the script
  // nor says so loudly. Found in two runs on 2026-10-18, reported by neither.
  check(exists('pnpm-workspace.yaml'), () => {
    const lines = (read('pnpm-workspace.yaml') ?? '')
      .split(/\r?\n/)
      .filter((l) => !/^\s*#/.test(l) && /set this to true or false/i.test(l));
    return lines.length
      ? 'pnpm left a placeholder in `pnpm-workspace.yaml` for a build-script ' +
          `approval nobody made: ${lines
            .map((l) => `\`${l.trim()}\``)
            .join(' · ')}. Whether a dependency may run its build script is ` +
          "the owner's call (rule 4), and until then the choice is half made"
      : null;
  });

  // 🔴 Candidates, not a finished `verify`. Composing one assumes the scripts
  // are green, and there is no way to know without running them — a proposal
  // once chained the only two that were failing. So what can be asserted here
  // is **what to look at**, not what to write.
  check(Boolean(pkg), () => {
    if (scripts.verify) return null;
    const found = verifyCandidates(scripts);
    return found.length
      ? 'there is no `verify` script, which is the only thing CI invokes. ' +
          `Candidates already here: ${found
            .map((s) => `\`${s}\` → \`${scripts[s]}\``)
            .join(' · ')}. **The name misleads and the command does not**: ` +
          'one of those may write rather than check, and you see it by ' +
          'reading what it runs. **Run them one at a time before chaining ' +
          'them**, and the ones that come out red stay out and are declared ' +
          'as a written exception: a `verify` born red is ignored from day ' +
          'one. 🔴 **But green is not enough**: what belongs in it is the ' +
          'check that **exits non-zero on a problem it reports itself**. ' +
          '`eslint` exits **0** on "1 problem (0 errors, 1 warning)", so it ' +
          'needs `--max-warnings=0` or its green asserts nothing'
      : 'there is no `verify` script and nothing to chain into one. Before a ' +
          'CI comes the first check: without one, green asserts nothing';
  });

  // 🔴 That a workflow exists says nothing about what it checks. A CI can sit
  // green for months running only `build` while the lint errors nobody sees
  // pile up. Existing is not working.
  //
  // 🔴 **Only with `pkg`.** The CI mould invokes `pnpm run verify` and nothing
  // else, so in a repo with no `package.json` there is no script for it to
  // invoke: the workflow is born red. And a CI red on day one is ignored from
  // day one, which is what this same file says three warnings above.
  check(Boolean(pkg), () => {
    if (ci === null)
      return (
        'there is no CI workflow, so "done" here is an opinion. The mould is ' +
        'at `~/.claude/reference/templates/ci.yml` and goes to ' +
        '`.github/workflows/ci.yml`'
      );
    if (ci === 'does-not-invoke-verify')
      return (
        'there is a CI workflow but it **does not invoke `verify`**: it lists ' +
        'its own checks, so what runs on your machine and what runs in CI are ' +
        'two lists that drift apart. The green of that CI does not assert ' +
        'what you think it asserts'
      );
    return null;
  });

  // 🔴 A green `verify` on your machine only proves **your machine**. If the
  // repo has a `.env`, the build is using it and the runner **will not have
  // it**: rule 3 requires it gitignored, so it does not travel by construction.
  //
  // _Measured while harnessing a repo with months on it:_ `verify` gave exit 0
  // in place and **exit 1 on a clean clone**, because the prerender initialised
  // an SDK that demands ten environment variables. The CI would have been
  // committed **born red**, and nobody would have known until the first push.
  //
  // It is the lesson of the link checker one floor down: a check that runs in
  // one environment **only checks that environment**. There it was the
  // operating system; here it is having the variables file next to you.
  check(true, () =>
    exists('.env')
      ? 'this repo has a `.env`, so **your local `verify` leans on variables ' +
        'CI will not have** — rule 3 gitignores it, so it does not travel. ' +
        '**Check before committing the workflow**: clone clean, install with ' +
        'a frozen lockfile and run `verify` there. If it comes out red, the ' +
        'CI would be born red'
      : null,
  );

  return { missing: out, checked, skipped };
}

// Whether a CI exists and whether it invokes `verify`. Three answers, not two:
// `null` is no workflow at all, and the other two tell a workflow that runs the
// one command from a workflow that enumerates its own checks. The difference
// matters because the second looks like coverage and drifts.
//
// ⚠️ It accepts `pnpm verify` as well as `pnpm run verify`. The short form is a
// trap of its own on Windows — it goes green when the script does not exist —
// but a workflow using it **is** invoking the check, and this function answers
// what it invokes, not how well it is written.
export function readCi(files) {
  if (!files || !files.length) return null;
  const invokes = files.some((text) =>
    /\b(pnpm|npm|yarn)\s+(run\s+)?verify\b/.test(String(text)),
  );
  return invokes ? 'invokes-verify' : 'does-not-invoke-verify';
}
