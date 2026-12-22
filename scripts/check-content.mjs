// Checks that the French, English and German versions of every page have the
// same structure. Photos and layout are set once in the French section and
// shared with the other languages by block position, so the three languages
// must have the same blocks, in the same order, with the same number of
// items (cards, team members, events, galleries...).
//
// Run by `npm run build:site` before every build. A mismatch is only a
// warning: the site shows the French version of that part until it is
// translated (see src/lib/content.ts). Only a missing language section,
// which would break the page, stops the deploy.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { LIST_KEY, sameList } from '../src/lib/align.mjs'

const dir = process.argv[2] ?? 'content'
const LANGS = ['fr', 'en', 'de']
const NAMES = { fr: 'français', en: 'anglais', de: 'allemand' }
const problems = []

function report(file, label, fr, en, blocking = false) {
  problems.push({ file, label, fr, en, blocking })
}

for (const file of readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'settings.json').sort()) {
  const data = JSON.parse(readFileSync(join(dir, file), 'utf8'))
  const label = data.label || file
  const missing = LANGS.filter((l) => !data[l])
  if (missing.length) {
    report(file, label, `Section manquante : ${missing.map((l) => NAMES[l]).join(', ')}.`, `Missing section: ${missing.join(', ')}.`, true)
    continue
  }
  const base = data.fr.blocks ?? []
  for (const lang of ['en', 'de']) {
    const blocks = data[lang].blocks ?? []
    if (blocks.length !== base.length) {
      report(
        file,
        label,
        `Le français a ${base.length} bloc(s), ${NAMES[lang]} en a ${blocks.length}. Ajoutez ou supprimez le même bloc, à la même place, dans les trois langues.`,
        `French has ${base.length} block(s), ${lang} has ${blocks.length}. Add or remove the same block, in the same position, in all three languages.`,
      )
      continue
    }
    base.forEach((block, i) => {
      const other = blocks[i]
      if (block.type !== other.type) {
        report(
          file,
          label,
          `Bloc n°${i + 1} : « ${block.type} » en français mais « ${other.type} » en ${NAMES[lang]}. L'ordre des blocs doit être identique.`,
          `Block #${i + 1}: "${block.type}" in French but "${other.type}" in ${lang}. Blocks must be in the same order.`,
        )
        return
      }
      if (!sameList(block, other)) {
        const key = LIST_KEY[block.type]
        const a = block[key]?.length ?? 0
        const b = other[key]?.length ?? 0
        report(
          file,
          label,
          a === b
            ? `Bloc n°${i + 1} (${block.type}) : les noms ne sont pas les mêmes en français et en ${NAMES[lang]}.`
            : `Bloc n°${i + 1} (${block.type}) : ${a} élément(s) en français, ${b} en ${NAMES[lang]} (${key}). Même nombre, même ordre.`,
          a === b
            ? `Block #${i + 1} (${block.type}): the names differ between French and ${lang}.`
            : `Block #${i + 1} (${block.type}): ${a} item(s) in French, ${b} in ${lang} (${key}). Same count, same order.`,
        )
      }
    })
  }
}

if (problems.length === 0) {
  console.log(`check-content: les trois langues ont la même structure / all three languages line up.`)
  process.exit(0)
}

console.error('\ncheck-content: les langues ne sont pas alignées / languages are out of step\n')
for (const p of problems) {
  console.error(`  ✗ ${p.label} (${p.file})\n      ${p.fr}\n      ${p.en}\n`)
  if (process.env.GITHUB_ACTIONS) {
    console.error(`::${p.blocking ? 'error' : 'warning'} file=${join(dir, p.file).replace(/\\/g, '/')},title=Langues non alignées / Languages out of step::${p.fr} — ${p.en}`)
  }
}
const blocked = problems.some((p) => p.blocking)
console.error(
  blocked
    ? 'Le site en ligne reste inchangé tant qu\'une section manque. / The live site stays unchanged while a section is missing.\n'
    : 'Le site est publié ; ces parties s\'affichent en français en attendant leur traduction. / The site is published; these parts show in French until they are translated.\n',
)
process.exit(blocked ? 1 : 0)
