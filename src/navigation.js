import { ref } from 'vue'
import { currentPage, pages } from '@/pages.js'

/**
 * Przełączanie podstron bez przeładowania. Każda podstrona nadal istnieje jako osobny plik HTML
 * (dla wyszukiwarek i bezpośrednich wejść), ale w przeglądarce kliknięcie w link do innej
 * podstrony podmienia tylko tytuł, meta tagi i opis pod generatorami, bez ładowania aplikacji od nowa.
 */
export const activePage = ref(currentPage())

const HEAD_SELECTORS = [
  'title',
  'meta[name="description"]',
  'link[rel="canonical"]',
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:url"]',
  'script[type="application/ld+json"]',
]

const cache = new Map()

function fetchPage (path) {
  if (!cache.has(path)) {
    const request = fetch(path)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        return response.text()
      })
      .then(html => new DOMParser().parseFromString(html, 'text/html'))
    request.catch(() => cache.delete(path))
    cache.set(path, request)
  }
  return cache.get(path)
}

function applyDocument (doc, page) {
  for (const selector of HEAD_SELECTORS) {
    const current = document.head.querySelector(selector)
    const next = doc.head.querySelector(selector)
    if (current && next) {
      current.replaceWith(next.cloneNode(true))
    }
  }
  const info = document.querySelector('#opis')
  const nextInfo = doc.querySelector('#opis')
  if (info && nextInfo) {
    info.innerHTML = nextInfo.innerHTML
  }
  document.documentElement.dataset.page = page.id
  activePage.value = page
}

export async function navigate (path, { push = true } = {}) {
  const page = pages.find(p => p.path === path)
  if (!page) {
    location.href = path
    return
  }
  if (page.id === activePage.value.id && push) {
    return
  }
  try {
    const doc = await fetchPage(path)
    applyDocument(doc, page)
    if (push) {
      history.pushState({ page: page.id }, '', path)
      window.scrollTo({ top: 0 })
    }
  } catch {
    // bez sieci albo błąd serwera: zwykłe przejście na stronę
    location.href = path
  }
}

function onClick (event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return
  }
  const link = event.target.closest?.('a[href]')
  if (!link || (link.target && link.target !== '_self')) {
    return
  }
  const url = new URL(link.href, location.href)
  if (url.origin !== location.origin || url.hash || !pages.some(p => p.path === url.pathname)) {
    return
  }
  event.preventDefault()
  navigate(url.pathname)
}

export function installNavigation () {
  document.addEventListener('click', onClick)
  window.addEventListener('popstate', () => navigate(location.pathname, { push: false }))
}
