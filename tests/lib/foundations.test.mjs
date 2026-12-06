import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  foundations,
  verifyCandidates,
  readCi,
} from '../../lib/foundations.mjs';

const nothing = () => false;
const has =
  (...names) =>
  (n) =>
    names.includes(n);
const full = {
  packageManager: 'pnpm@10.34.1',
  engines: { node: '24.x' },
  scripts: { verify: 'pnpm run test' },
};

// 🔴 The harness demands a pinned version, a pinned manager, LF endings and a
// CI — four of layer 1's rules — and until 2026-09-07 it looked at none of them
// while generating the file that carries those very rules.
test('a bare project is told what layer 1 asks for and it lacks', () => {
  const { missing: out } = foundations({
    pkg: { scripts: { build: 'x' } },
    ci: null,
    exists: nothing,
  });
  const joined = out.join('\n');
  assert.match(joined, /`\.gitattributes` is missing/);
  assert.match(joined, /Node version is not pinned/);
  assert.match(joined, /`packageManager` is not in/);
  assert.match(joined, /no `verify` script/);
  assert.match(joined, /no CI workflow/);
  assert.equal(out.length, 5);
});

test('a project with all four in place is told nothing', () => {
  const { missing: out } = foundations({
    pkg: full,
    ci: 'invokes-verify',
    exists: has('.gitattributes', '.nvmrc'),
  });
  assert.deepEqual(out, [], `it complained: ${out.join(' | ')}`);
});

// 🔴 Measured on 2026-09-09: a generator kept writing `>=22.0.0`, and the
// presence check above waved it through — there **was** an `engines.node`. A
// range admits any version above it, which is what a machine holding several
// installed Node versions needs a pin to rule out.
test('`engines.node` as a range is not a pin, even though it is there', () => {
  const { missing: out } = foundations({
    pkg: { ...full, engines: { node: '>=22.0.0' } },
    ci: 'invokes-verify',
    exists: has('.gitattributes', '.nvmrc'),
  });
  assert.match(out.join('\n'), /`engines\.node` is `>=22\.0\.0`, a range/);
  assert.equal(out.length, 1);
});

test('a bare major or an `.x` pin are both accepted', () => {
  for (const node of ['24', '24.x', '24.16.0']) {
    const { missing: out } = foundations({
      pkg: { ...full, engines: { node } },
      ci: 'invokes-verify',
      exists: has('.gitattributes', '.nvmrc'),
    });
    assert.deepEqual(out, [], `${node} was rejected: ${out.join(' | ')}`);
  }
});

// 🔴 That a workflow exists says nothing about what it checks. One that lists
// its own steps looks like coverage and drifts from what runs on your machine.
test('a CI that does not invoke the check is worse than none in one way', () => {
  const { missing: out } = foundations({
    pkg: full,
    ci: 'does-not-invoke-verify',
    exists: has('.gitattributes', '.nvmrc'),
  });
  assert.equal(out.length, 1);
  assert.match(out[0], /does not invoke/);
});

// 🔴 A green verify on your machine only proves your machine.
// Rule 11, found missing in two runs on 2026-10-18 that never mentioned it.
// Only a repo with dependencies is asked: one without has nothing to age.
const withDeps = { ...full, dependencies: { express: '^4.19.2' } };
const run = (workspace, pkg = withDeps) =>
  foundations({
    pkg,
    ci: 'invokes-verify',
    exists: (n) =>
      ['.gitattributes', '.nvmrc'].includes(n) ||
      (n === 'pnpm-workspace.yaml' && workspace !== null),
    read: (n) => (n === 'pnpm-workspace.yaml' ? workspace : null),
  });

test('🔴 a repo with dependencies and no minimumReleaseAge is told', () => {
  const none = run(null).missing.join('\n');
  assert.match(none, /`minimumReleaseAge` is not set: there is no/);
  const other = run('packages: []\n').missing.join('\n');
  assert.match(other, /not set in `pnpm-workspace\.yaml`/);
  assert.deepEqual(run('minimumReleaseAge: 10080\n').missing, []);
});

test('a commented-out minimumReleaseAge is not a setting', () => {
  const out = run('# minimumReleaseAge: 10080\npackages: []\n').missing;
  assert.equal(out.length, 1);
});

test('a repo with no dependencies is not asked for minimumReleaseAge', () => {
  const res = run(null, full);
  assert.deepEqual(res.missing, []);
  assert.ok(res.skipped >= 1, 'the check should count as skipped');
});

test("🔴 pnpm's own placeholder in the workspace file is an open finding", () => {
  const out = run(
    'minimumReleaseAge: 10080\nallowBuilds:\n  esbuild: set this to true or false\n',
  ).missing.join('\n');
  assert.match(out, /pnpm left a placeholder/);
  assert.match(out, /esbuild: set this to true or false/);
  // The same words in a comment are documentation, not a pending choice.
  assert.deepEqual(
    run('minimumReleaseAge: 10080\n# esbuild: set this to true or false\n')
      .missing,
    [],
  );
});

test('a .env is named, because CI will not have it', () => {
  const { missing: out } = foundations({
    pkg: full,
    ci: 'invokes-verify',
    exists: has('.gitattributes', '.nvmrc', '.env'),
  });
  assert.equal(out.length, 1);
  assert.match(out[0], /leans on variables CI will not have/);
});

// 🔴 Only with a package.json. The CI mould invokes one command and nothing
// else, so in a repo with no manifest the workflow is born red — and a CI red
// on day one is ignored from day one.
test('a repo with no manifest is not told to add a CI', () => {
  const { missing: out } = foundations({
    pkg: null,
    ci: null,
    exists: nothing,
  });
  assert.equal(out.length, 1, out.join(' | '));
  assert.match(out[0], /gitattributes/);
});

// 🔴 It declares what does NOT check, not what does. A closed list of five
// names leaves a project whose scripts are called something else with no
// candidates at all.
test('a script with an unexpected name is still a candidate', () => {
  assert.deepEqual(verifyCandidates({ check: 'astro check', format: 'x' }), [
    'check',
    'format',
  ]);
});

test('what can never be a check is excluded, and lifecycles with it', () => {
  const c = verifyCandidates({
    dev: 'x',
    start: 'x',
    serve: 'x',
    preview: 'x',
    watch: 'x',
    verify: 'x',
    prebuild: 'x',
    postinstall: 'x',
    test: 'x',
  });
  assert.deepEqual(c, ['test']);
});

// 🔴 `build` opens the list: it is the check most often green and the only one
// that proves the project builds. And the rest are alphabetical so the output
// does not depend on the order they sit in package.json.
test('build comes first, and the order does not follow package.json', () => {
  const c = verifyCandidates({ zebra: 'x', test: 'x', build: 'x', alpha: 'x' });
  assert.deepEqual(c, ['build', 'test', 'alpha', 'zebra']);
});

// ⚠️ `format` is not excluded although its name suggests writing: it is often
// `prettier --check .`, and the warning prints the command beside the name
// because the name misleads and the command does not.
test('format is a candidate, and the command is what tells', () => {
  assert.ok(
    verifyCandidates({ format: 'prettier --check .' }).includes('format'),
  );
  const { missing: out } = foundations({
    pkg: { scripts: { format: 'prettier --check .' } },
    ci: 'invokes-verify',
    exists: has('.gitattributes', '.nvmrc'),
  });
  assert.match(out.join(''), /`format` → `prettier --check \.`/);
});

test('the CI answer has three values, not two', () => {
  assert.equal(readCi([]), null);
  assert.equal(readCi(null), null);
  assert.equal(readCi(['- run: pnpm run build']), 'does-not-invoke-verify');
  assert.equal(readCi(['- run: pnpm run verify']), 'invokes-verify');
  // The short form is a trap of its own, but it is still invoking the check.
  assert.equal(readCi(['- run: pnpm verify']), 'invokes-verify');
});

// 🔴 Each pin passes on its own and the pair still disagrees: there is an
// `.nvmrc`, and `engines.node` is a pin rather than a range. Nothing looked at
// the two together, so a repo running one version per session and enforcing
// another at install came out clean.
test('two pins that disagree are caught, though each one is valid', () => {
  const { missing } = foundations({
    pkg: { ...full, engines: { node: '22.x' } },
    ci: 'invokes-verify',
    exists: has('.gitattributes', '.nvmrc'),
    read: () => '24\n',
  });
  assert.equal(missing.length, 1, missing.join(' | '));
  assert.match(missing[0], /`\.nvmrc` pins Node 24 and `engines\.node`/);
});

test('the same major written two ways is not a disagreement', () => {
  for (const [file, declared] of [
    ['24\n', '24.x'],
    ['24\r\n', '24'],
    ['v24.16.0\n', '24.x'],
  ]) {
    const { missing } = foundations({
      pkg: { ...full, engines: { node: declared } },
      ci: 'invokes-verify',
      exists: has('.gitattributes', '.nvmrc'),
      read: () => file,
    });
    assert.deepEqual(missing, [], `${file} vs ${declared}: ${missing.join()}`);
  }
});

// An `.nvmrc` with no number in it — `lts/jod`, an empty file — is not compared
// at all: a guess here would report a disagreement that does not exist.
test('an `.nvmrc` that names no number is not compared', () => {
  const { missing } = foundations({
    pkg: full,
    ci: 'invokes-verify',
    exists: has('.gitattributes', '.nvmrc'),
    read: () => 'lts/jod\n',
  });
  assert.deepEqual(missing, []);
});

// 🔴 `CHECKS = 7` was a constant, so a repo with no manifest was told `7
// checked` having looked at two. A figure that does not move when the code does
// is not a measurement, and it sat next to the misses lending them credibility.
test('the count is what ran, and what cannot run is not a pass', () => {
  const bare = foundations({ pkg: null, ci: null, exists: nothing });
  assert.equal(bare.checked + bare.skipped, 10);
  assert.ok(bare.skipped > 0, 'a repo with no manifest skips checks');
  assert.equal(bare.checked, 2);

  const whole = foundations({
    pkg: withDeps,
    ci: 'invokes-verify',
    exists: has('.gitattributes', '.nvmrc', 'pnpm-workspace.yaml'),
    read: (n) =>
      n === 'pnpm-workspace.yaml' ? 'minimumReleaseAge: 10080\n' : '24\n',
  });
  assert.equal(whole.skipped, 0);
  assert.equal(whole.checked, 10);
});
