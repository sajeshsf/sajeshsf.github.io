// Vite plugin: writes dist/sitemap.xml at build time from the static pages and
// every published post in src/data/blog. Posts with `draft: true` are left out,
// so a draft stays unlisted until its flag is removed.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { slugify } from '../src/utils/slugify.js'

const SITE = 'https://sajeshsf.github.io'

const STATIC_PAGES = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about/', changefreq: 'monthly', priority: '0.9' },
  { path: '/experience/', changefreq: 'monthly', priority: '0.9' },
  { path: '/projects/', changefreq: 'monthly', priority: '0.9' },
  { path: '/writing/', changefreq: 'weekly', priority: '0.8' },
  { path: '/horology/', changefreq: 'monthly', priority: '0.8' },
  { path: '/horology/#how-hand-wound-watches-work', changefreq: 'monthly', priority: '0.7' },
]

// Fallback for post files that cannot be imported by Node (e.g. they import
// images): read the simple top-level fields straight from the source.
function readPostFields(source) {
  const field = (name) =>
    source.match(new RegExp(`^\\s*${name}:\\s*['"\`]([^'"\`]+)['"\`]`, 'm'))?.[1]
  return {
    id: field('id'),
    title: field('title'),
    date: field('date'),
    updated: field('updated'),
    draft: /^\s*draft:\s*true\b/m.test(source),
  }
}

async function loadPost(file) {
  try {
    const mod = await import(pathToFileURL(file).href)
    if (mod.default) return mod.default
  } catch {
    // fall through to the source reader
  }
  return readPostFields(readFileSync(file, 'utf8'))
}

export async function buildSitemap(blogDir, today = new Date().toISOString().slice(0, 10)) {
  const files = readdirSync(blogDir).filter((f) => f.endsWith('.js')).sort()
  const posts = (await Promise.all(files.map((f) => loadPost(join(blogDir, f)))))
    .filter((post) => post && post.draft !== true)

  const entries = [
    ...STATIC_PAGES.map((page) => ({ ...page, lastmod: today })),
    ...posts.map((post) => ({
      path: `/writing/#${post.id ?? slugify(post.title ?? '')}`,
      lastmod: post.updated ?? post.date ?? today,
      changefreq: 'monthly',
      priority: '0.7',
    })),
  ]

  const urls = entries
    .map(
      (e) => `  <url>
    <loc>${SITE}${e.path}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

export default function sitemapPlugin({ blogDir }) {
  return {
    name: 'sitemap',
    apply: 'build',
    async generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: await buildSitemap(blogDir),
      })
    },
  }
}
