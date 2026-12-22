import { pages, SITE_URL } from '../src/pages.js'
import { generatorContent } from './content.js'

function escape (s) {
  return s
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
}

function head(page) {
  const url = SITE_URL + page.path
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: page.id === 'all' ? 'Generator danych testowych' : page.h1,
    url,
    description: page.description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Dowolny (przeglądarka internetowa)',
    inLanguage: 'pl',
    codeRepository: 'https://github.com/devmate-pl/random-ids',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'PLN' },
  }
  // nazwa witryny w wynikach Google (inaczej bierze ją z domeny devmate.pl, czyli LogViewFX)
  const webSite = page.id === 'all' ? `
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Generator danych testowych',
      alternateName: ['Generatory devmate.pl', 'generatory.devmate.pl'],
      url: SITE_URL + '/',
    })}</script>` : ''
  return `<title>${escape(page.title)}</title>
    <meta name="description" content="${escape(page.description)}"/>
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${escape(page.title)}">
    <meta property="og:description" content="${escape(page.description)}">
    <meta property="og:url" content="${url}">
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>${webSite}`
}

const privacy = `
        <p>
            Wszystkie numery są wyliczane w Twojej przeglądarce. Nic nie jest wysyłane na serwer, a ustawienia
            generatorów (np. płeć i wiek dla numeru PESEL) są zapisywane wyłącznie lokalnie, w pamięci przeglądarki.
        </p>`

function intro(page) {
  if (page.id === 'all') {
    return `<h1 id="opis-tytul">Generator danych testowych: PESEL, NIP, REGON, dowód osobisty, paszport, NRB i UUID</h1>
        <p>
            To darmowe narzędzie dla programistów, testerów i analityków, którzy potrzebują poprawnych formalnie
            identyfikatorów do testowania aplikacji, formularzy, baz danych i integracji. Każdy wygenerowany numer ma
            prawidłową strukturę i sumę kontrolną, dzięki czemu przechodzi walidację tak jak prawdziwy numer, ale nie
            pochodzi z żadnej bazy danych i nie jest przypisany do konkretnej osoby ani firmy.
        </p>${privacy}`
  }
  const c = generatorContent[page.id]
  return `<h1 id="opis-tytul">${escape(page.h1)}</h1>${c.body}${c.uses}${privacy}`
}

function generators(page) {
  const others = pages.filter(p => p.id !== 'all')
  if (page.id === 'all') {
    const cards = others.map(p => {
      const c = generatorContent[p.id]
      return `
                <article class="info__card">
                    <h3><a href="${p.path}">${c.name}</a></h3>${c.body}
                </article>`
    }).join('')
    return `<div class="info__section">
            <h2>Jakie identyfikatory można wygenerować?</h2>
            <p>Każdy generator ma też osobną stronę, jeśli potrzebujesz tylko jednego rodzaju numeru.</p>
            <div class="info__grid">${cards}
            </div>
        </div>`
  }
  const links = others
    .filter(p => p.id !== page.id)
    .map(p => `
                <li><a href="${p.path}">${generatorContent[p.id].name}</a></li>`)
    .join('')
  return `<div class="info__section">
            <h2>Inne generatory danych testowych</h2>
            <p>
                Potrzebujesz kilku identyfikatorów naraz? Na <a href="/">stronie głównej</a> znajdziesz wszystkie
                generatory w jednym miejscu.
            </p>
            <ul class="info__links">${links}
            </ul>
        </div>`
}

/** Wypełnia znaczniki <!--page:...--> w index.html treścią wybranej strony. */
export function renderPage(html, page) {
  return html
    .replace('<html lang="pl"', `<html lang="pl" data-page="${page.id}"`)
    .replace('<!--page:head-->', head(page))
    .replace('<!--page:intro-->', intro(page))
    .replace('<!--page:generators-->', generators(page))
}

/** Strona dla adresu URL (np. /generator-pesel/), domyślnie główna. */
export function pageForUrl(url) {
  const path = (url || '/').split(/[?#]/, 1)[0].replace(/\/?(index\.html)?$/, '/')
  return pages.find(p => p.path === path) ?? pages[0]
}

export function sitemap(lastmod) {
  const urls = pages.map(p => `  <url>
    <loc>${SITE_URL}${p.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${p.id === 'all' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}
