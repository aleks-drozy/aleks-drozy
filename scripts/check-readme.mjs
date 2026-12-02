// Checks the profile README before it merges (portfolio plan, section 7).
//
//   node scripts/check-readme.mjs                 checks README.md, links included
//   node scripts/check-readme.mjs other.md        checks another file
//   node scripts/check-readme.mjs --skip-links    text rules only, no network
//
// No dependencies: Node 20 or later. Exits 1 and lists every failure if any
// rule fails. The dash characters are built from their code points, so this
// file contains none of them.
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

const args = process.argv.slice(2)
const skipLinks = args.includes('--skip-links')
const file = path.resolve(args.find((a) => !a.startsWith('--')) ?? 'README.md')
const text = await readFile(file, 'utf8')
const lines = text.split(/\r?\n/)

const failures = []
const fail = (rule, detail) => failures.push(`${rule}: ${detail}`)
const lineOf = (index) => text.slice(0, index).split('\n').length

// 1. No en dash, em dash or double hyphen used as a dash. Figure dash, en
// dash, em dash, horizontal bar, two-em and three-em dash, the vertical forms
// of the em and en dash, and the small em dash; also their escapes and HTML
// entities; and two or three hyphens between two words, spaced or not.
const DASHES = [0x2012, 0x2013, 0x2014, 0x2015, 0x2e3a, 0x2e3b, 0xfe31, 0xfe32, 0xfe58]
const hex = DASHES.map((cp) => cp.toString(16)).join('|')
const dashRules = [
  ['dash character', new RegExp(`[${DASHES.map((cp) => String.fromCodePoint(cp)).join('')}]`, 'gu')],
  ['escaped dash', new RegExp(String.raw`\\u\{?0*(?:${hex})\}?|&#0*(?:${DASHES.join('|')});|&#x0*(?:${hex});|&[nm]dash;`, 'giu')],
  ['double hyphen used as a dash', /[\p{L}\p{N}](?: -{2,3} |-{2,3})[\p{L}\p{N}]/gu],
]
for (const [name, pattern] of dashRules) {
  for (const m of text.matchAll(pattern)) fail('no dashes', `${name} "${m[0]}" on line ${lineOf(m.index)}`)
}

// 2. No phone-shaped number (a generic shape, never real digits) and no phone link.
const PHONE_SHAPE = /\+?\d(?:[\s().-]{0,2}\d){8,}/g
for (const m of text.matchAll(PHONE_SHAPE)) fail('no phone number', `"${m[0]}" on line ${lineOf(m.index)}`)
if (/\btel:/i.test(text)) fail('no phone number', 'a tel: link')

// 3. Banned words and stale phrases.
const banned = [
  ['passionate', /\bpassionate\b/i],
  ['rock' + 'star', /\brock ?star\b/i],
  ['ninja', /\bninja\b/i],
  ['10x', /\b10x\b/i],
  ['guru', /\bguru\b/i],
  ['live SaaS', /\blive\s+SaaS\b/i],
  ['from ' + 'scratch', new RegExp(`\\bfrom ${'scr'}atch\\b`, 'i')],
  ['solo', /\bsolo\b/i],
  ['under review', /\bunder (active )?(maintainer )?review\b/i],
  ['any ' + 'commit', new RegExp(`\\bany ${'com'}mit\\b`, 'i')],
  ['native-speaker', /\bnative[- ]speaker\b/i],
  ['verdict PLACEBO', /\bverdict:?\s+PLACEBO\b/],
  ['0 of 39 on its own', /\b0 of 39\b/i],
  ['available now', /\bavailable now\b/i],
]
for (const [phrase, pattern] of banned) {
  lines.forEach((line, i) => {
    if (pattern.test(line)) fail('banned phrase', `"${phrase}" on line ${i + 1}`)
  })
}
lines.forEach((line, i) => {
  if (/DLT Capital/.test(line) && /part[- ]time/i.test(line)) fail('banned phrase', `"part-time" beside DLT Capital on line ${i + 1}`)
  if (/dublin[- ]bikes|ghost[- ]bus/i.test(line) && /\bpaus(e|ed|ing)\b|\bsuspend/i.test(line)) {
    fail('banned phrase', `"paused" for an offline service on line ${i + 1}`)
  }
})

// 4. The seven AI-agent-built repos: each is named and linked, and every line
// that names one carries the label. The role line is quoted exactly.
const AGENT_BUILT = [
  'webhook-reliability-lab',
  'fund-report-preflight',
  'eu261-rules-engine',
  'route-reconcile',
  'failover-bench',
  'defined-terms-check',
  'bond-auction-recompute',
]
const LABEL = 'AI-agent-built'
const ROLE_LINE = 'Commissioned by Alex. Researched, chosen, designed, written and tested by AI agents.'
for (const repo of AGENT_BUILT) {
  const name = new RegExp(`(?<![\\w-])${repo}(?![\\w-])`)
  const named = lines.map((line, i) => [line, i + 1]).filter(([line]) => name.test(line))
  if (named.length === 0) fail('agent-built label', `${repo} is not listed`)
  for (const [line, n] of named) {
    if (!line.includes(LABEL)) fail('agent-built label', `line ${n} names ${repo} without "${LABEL}"`)
  }
  if (!text.includes(`](https://github.com/aleks-drozy/${repo})`)) fail('agent-built label', `${repo} is not linked`)
}
if (!text.includes(ROLE_LINE)) fail('agent-built role line', 'not quoted character for character')

// 5. Exactly six merged upstream pull requests, each linked.
const MERGED_PRS = 6
const prLinks = new Set([...text.matchAll(/https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/pull\/\d+/g)].map((m) => m[0]))
if (prLinks.size !== MERGED_PRS) fail('merged pull requests', `${prLinks.size} pull request links, expected ${MERGED_PRS}`)

// 6. Every link resolves. GitHub and site links must answer 200 (after
// redirects); LinkedIn refuses automated requests, so it is checked by hand.
// Relative links must point at a file in the repo.
const targets = new Set()
for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) targets.add(m[1])
for (const m of text.matchAll(/\b(?:src|srcset|href)="([^"\s]+)"/g)) targets.add(m[1])

const byHand = []
const answered = []
async function status(url) {
  let last = 'no answer'
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: 'follow',
        headers: { 'user-agent': 'profile-readme-link-check' },
        signal: AbortSignal.timeout(20000),
      })
      await res.body?.cancel()
      if (res.status !== 429 && res.status < 500) return res.status
      last = String(res.status)
    } catch (error) {
      last = error.name === 'TimeoutError' ? 'timed out' : error.message
    }
    await new Promise((resolve) => setTimeout(resolve, 2000 * attempt))
  }
  return last
}

const web = []
for (const target of targets) {
  if (target.startsWith('mailto:')) continue
  if (/^https?:\/\//.test(target)) {
    if (/(^|\.)linkedin\.com$/.test(new URL(target).hostname)) byHand.push(target)
    else web.push(target)
    continue
  }
  if (target.startsWith('#')) continue
  try {
    await access(path.resolve(path.dirname(file), target.split('#')[0]))
  } catch {
    fail('links', `${target} is not a file in the repo`)
  }
}
if (!skipLinks) {
  const queue = [...web]
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      const code = await status(url)
      if (code === 200) answered.push(url)
      else fail('links', `${url} answered ${code}`)
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker))
}

if (failures.length > 0) {
  console.error(`check-readme: ${failures.length} failure(s) in ${path.basename(file)}`)
  for (const f of failures) console.error(`  ${f}`)
  process.exit(1)
}
const linkNote = skipLinks
  ? `${web.length} web links not fetched (--skip-links)`
  : `${answered.length} of ${web.length} web links answered 200`
console.log(`check-readme: ${path.basename(file)} passes (${linkNote}; by hand: ${byHand.join(', ') || 'none'})`)
