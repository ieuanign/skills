#!/usr/bin/env node
// The prerequisites an unattended run cannot supply for itself, the ones it defaults instead, and
// where the main checkout stands against the trunk.
//
//   node preconditions.mjs <repo-root> dev-loop
//
// `.mjs` on purpose: this ships into arbitrary repositories, and a `.js` file's module system is
// decided by whichever package.json happens to be nearest once it is installed.

import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

// Two profiles, split by what the facts describe: the pipeline's own artifacts, and what any skill
// needs to make a fresh worktree runnable and prove a change good.
const PIPELINE = 'docs/agents/dev-loop.md'
const WORKTREE = 'docs/agents/worktree.md'
const WORKTREEINCLUDE = '.worktreeinclude'

const profileKey = (file, key, supplies) => ({
  label: key,
  where: `\`${file}\`, under \`## ${key}\``,
  supplies,
  answered: profiles => hasContent(profiles.get(file), key),
})

const worktreeinclude = supplies => ({
  label: `\`${WORKTREEINCLUDE}\``,
  where: 'the repository root, tracked, in gitignore syntax',
  supplies,
  answered: (_profiles, root) => existsSync(join(root, WORKTREEINCLUDE)),
})

// Keyed by caller because each entry names the run that supplies it, and naming a run that cannot
// supply the thing is worse than naming nothing.
const CALLERS = {
  'dev-loop': {
    blocking: [
      profileKey(WORKTREE, 'Setup command', 'one gated `/dev-loop` run asks for it at the first provisioning'),
      profileKey(WORKTREE, 'Full-suite command', "one gated `/dev-loop` run asks for it at Act 0's step 9"),
      worktreeinclude('one gated `/dev-loop` run offers the candidates and writes the file'),
    ],
    defaults: [
      [PIPELINE, 'Branch template', '`feat/{issue}`, sub-lanes `feat/{issue}-{area}`'],
      [PIPELINE, 'PR title format', '`<type>(<scope>): #<issue> - <title>`'],
      [PIPELINE, 'PR body template', 'the core elements alone, in the order Gate 2 lists them'],
      [PIPELINE, 'CI wait', "`none` — no sub-lane waits for its pull request's CI"],
      [WORKTREE, 'Fix cycles', '`2`'],
    ],
  },
}

/**
 * The profile's `## <Heading>` sections, lowercased, → the lines beneath each.
 *
 * Fenced lines and deeper headings are content, never boundaries: the PR body template's own fence
 * carries `##` lines, and a key answered under a `### <variant>` of its own is still answered.
 */
function sections(text) {
  const found = new Map()
  let key = null
  let fenced = false
  for (const line of text.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced
    else if (!fenced && /^#{1,2}\s/.test(line)) {
      const heading = /^##\s+(\S.*?)\s*$/.exec(line)
      key = heading ? heading[1].toLowerCase() : null
      if (key && !found.has(key)) found.set(key, [])
      continue
    }
    if (key) found.get(key).push(line)
  }
  return found
}

// Any non-blank content answers the key, whatever it says: `none` and `0` are answers like any
// other, and a module that judged a value would re-decide what a human already settled.
const hasContent = (profile, key) =>
  (profile.get(key.toLowerCase()) ?? []).some(line => line.trim() !== '')

// A repository with no profile is missing every key, which is a report and not an error.
function read(root, file) {
  try {
    return readFileSync(join(root, file), 'utf8')
  } catch {
    return ''
  }
}

function check(root, caller) {
  // One map per file, never merged: a key absent from the profile that holds it is missing, and
  // reading the other one would let a run start on a key nobody supplied.
  const profiles = new Map([PIPELINE, WORKTREE].map(file => [file, sections(read(root, file))]))
  const spec = CALLERS[caller]
  return {
    blocking: spec.blocking.filter(entry => !entry.answered(profiles, root)),
    defaults: spec.defaults.filter(([file, key]) => !hasContent(profiles.get(file), key)),
  }
}

const NEVER_PERSISTED =
  'Used for this run and written to no profile — one gated run is what persists an answer.'

function render({ blocking, defaults }) {
  const cannot = blocking.map(e => `- **${e.label}** — ${e.where} — ${e.supplies}.`)
  const taken = defaults.map(([, key, value]) => `- **${key}** — ${value}`)
  return [
    '### Missing, cannot run',
    '',
    ...(cannot.length ? cannot : ['None.']),
    '',
    '### Missing, default taken',
    '',
    ...(taken.length ? [NEVER_PERSISTED, '', ...taken] : ['None.']),
  ].join('\n')
}

// stdout only, bounded: a hung or failing git or gh is an unread fact, never a throw or a refusal.
function run(root, cmd, args) {
  const r = spawnSync(cmd, args, {
    cwd: root,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
    timeout: 15000,
  })
  return r.status === 0 ? r.stdout.trim() : null
}

const git = (root, ...args) => run(root, 'git', args)

// Not read is never not merged: only a state gh actually reported decides either way.
function pullRequest(root, branch) {
  const out = run(root, 'gh', ['pr', 'view', branch, '--json', 'number,state,mergedAt'])
  let pr
  try {
    pr = JSON.parse(out)
  } catch {
    return 'its pull request was not read'
  }
  if (pr?.state === 'MERGED') return `its pull request #${pr.number} merged`
  if (pr?.state === 'OPEN' || pr?.state === 'CLOSED') return `its pull request #${pr.number} is not merged`
  return 'its pull request was not read'
}

function mainCheckout(root) {
  const symbolic = git(root, 'symbolic-ref', '--short', '-q', 'refs/remotes/origin/HEAD')
  const fallback = symbolic?.startsWith('origin/') ? symbolic.slice('origin/'.length) : 'main'
  const trunk = `origin/${fallback}`
  const head = git(root, 'rev-parse', '--verify', '-q', 'HEAD^{commit}')
  const tip = git(root, 'rev-parse', '--verify', '-q', `refs/remotes/${trunk}^{commit}`)
  const entries = []
  if (!head) entries.push('- **`HEAD`** — git cannot resolve it.')
  if (!tip) entries.push(`- **\`${trunk}\`** — git cannot resolve the trunk.`)
  if (head && tip && head !== tip) {
    const branch = git(root, 'symbolic-ref', '--short', '-q', 'HEAD')
    const where = `not at the trunk, \`${trunk}\``
    if (!branch) entries.push(`- **Detached \`HEAD\`** — ${where}.`)
    else if (branch === fallback) entries.push(`- **\`${branch}\`** — ${where}.`)
    else entries.push(`- **\`${branch}\`** — ${where} — ${pullRequest(root, branch)}.`)
  }
  return { trunk, entries }
}

const UNAFFECTED =
  'This run is unaffected: plans are drawn against the trunk and worktrees branched from it.'

function renderCheckout({ trunk, entries }) {
  return [
    '### Main checkout',
    '',
    ...(entries.length ? [UNAFFECTED, '', ...entries] : [`At the trunk, \`${trunk}\`.`]),
  ].join('\n')
}

const USAGE = `usage: preconditions.mjs <repo-root> <dev-loop>

Prints three blocks for the caller named: the prerequisites an unattended run cannot supply for
itself, the ones it takes a default for, and whether the main checkout's HEAD is at the trunk.
Exits non-zero when the first block is non-empty, whatever the third says. Reads both repo
profiles, stats one file, and reads git and one \`gh pr view\` — it writes and fetches nothing.`

function main(argv) {
  const [root, caller] = argv
  // Both arguments are required: a silent success on none would read as every prerequisite present.
  if (argv.length !== 2 || !root || !Object.hasOwn(CALLERS, caller)) {
    process.stderr.write(`${USAGE}\n`)
    return 2
  }
  const report = check(root, caller)
  process.stdout.write(`${render(report)}\n\n${renderCheckout(mainCheckout(root))}\n`)
  return report.blocking.length ? 1 : 0
}

// Node resolves a module's own path through symlinks and leaves argv[1] as the caller typed it, so a
// skill folder reached through one makes these differ — and an unresolved compare skips main() silently.
const invokedDirectly = invoked => {
  if (!invoked) return false
  if (import.meta.url === pathToFileURL(invoked).href) return true
  try {
    return import.meta.url === pathToFileURL(realpathSync(invoked)).href
  } catch {
    return false
  }
}

if (invokedDirectly(process.argv[1])) {
  process.exitCode = main(process.argv.slice(2))
}
