import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pages } from '../src/pages.js'
import { pageForUrl, renderPage, sitemap } from './render.js'

/**
 * Osobny plik HTML dla każdej strony z src/pages.js (własny tytuł, opis,
 * canonical i statyczny tekst), żeby wyszukiwarki widziały treść bez JS.
 *
 * - dev: index.html jest wypełniany treścią strony pasującej do adresu URL,
 * - build: po zbudowaniu dist/index.html służy jako szablon dla wszystkich
 *   stron (dist/generator-pesel/index.html itd.) i powstaje sitemap.xml.
 */
export default function pagesPlugin() {
  let outDir
  let isBuild = false
  return {
    name: 'seo-pages',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
      isBuild = config.command === 'build'
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        // przy budowaniu szablon zostaje nietknięty, strony powstają w closeBundle
        return ctx.server ? renderPage(html, pageForUrl(ctx.originalUrl)) : html
      },
    },
    closeBundle() {
      if (!isBuild) {return}
      const templatePath = join(outDir, 'index.html')
      const template = readFileSync(templatePath, 'utf8')
      for (const page of pages) {
        const dir = join(outDir, page.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), renderPage(template, page))
      }
      writeFileSync(join(outDir, 'sitemap.xml'), sitemap(new Date().toISOString().slice(0, 10)))
    },
  }
}
