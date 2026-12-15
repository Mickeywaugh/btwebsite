/**
 * Syncs the stock data drop-in (public/data/stock.json — replace this file to
 * update the website stock list) into src/data so it is bundled and statically
 * prerendered into the /stock/ page HTML.
 *
 * Also makes datasheets web-available: every ds entry whose PDF is missing from
 * public/datasheets/ is copied from its source path (docs[].src) when the file
 * exists on this machine. Local source paths (docs) are stripped from the
 * generated bundle data.
 */
import { readFileSync, writeFileSync, existsSync, copyFileSync, mkdirSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'public', 'data', 'stock.json')
const dest = join(root, 'src', 'data', 'stock.generated.json')
const dsDir = join(root, 'public', 'datasheets')

const data = JSON.parse(readFileSync(src, 'utf8'))
if (!data || !Array.isArray(data.items) || !data.meta) {
  throw new Error('public/data/stock.json: unexpected shape (expected { meta, items[] })')
}

mkdirSync(dsDir, { recursive: true })

// filename → local source path, from the docs entries
const sourceByName = new Map()
for (const item of data.items) {
  for (const doc of item.docs ?? []) {
    if (doc?.name && doc?.src && !sourceByName.has(doc.name)) sourceByName.set(doc.name, doc.src)
  }
}

let copied = 0
let available = 0
let missing = 0

// Optional size budget (MB) for datasheet copies — used for publish bundles
// with a hard size cap. Highest-stock references get their PDF first.
const budgetMb = Number(process.env.STOCK_PDF_BUDGET_MB || 0)
let budgetBytes = budgetMb > 0 ? budgetMb * 1024 * 1024 : Infinity

const sorted = [...data.items].sort((a, b) => (b.qty ?? 0) - (a.qty ?? 0))
const allow = new Set()
for (const item of sorted) {
  for (const entry of item.ds ?? []) {
    const target = join(dsDir, entry.f)
    if (existsSync(target)) {
      allow.add(entry.f)
      continue
    }
    const from = sourceByName.get(entry.f)
    if (!from || !existsSync(from)) continue
    if (budgetBytes !== Infinity) {
      const size = statSyncSafe(from)
      if (size === null || size > budgetBytes) continue
      budgetBytes -= size
    }
    copyFileSync(from, target)
    copied++
    allow.add(entry.f)
  }
}

function statSyncSafe(p) {
  try {
    return statSync(p).size
  } catch {
    return null
  }
}

const items = data.items.map((item) => {
  const ds = (item.ds ?? []).map((entry) => {
    const web = allow.has(entry.f) || existsSync(join(dsDir, entry.f))
    if (web) available++
    else missing++
    return { d: entry.d, k: entry.k, f: entry.f, web }
  })
  const { docs: _docs, ...rest } = item // strip local source paths from bundle data
  return { ...rest, ds }
})

const out = {
  meta: { ...data.meta, datasheetsAvailable: available },
  items,
}
writeFileSync(dest, JSON.stringify(out))
console.log(
  `synced stock.json → src/data/stock.generated.json (${items.length} items, updated ${data.meta.updated}; datasheets: ${available} available, ${copied} copied, ${missing} on request)`
)
