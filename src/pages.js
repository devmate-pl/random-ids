/**
 * Lista podstron aplikacji.
 *
 * Używana w przeglądarce (nawigacja, wybór generatorów, nagłówek) oraz przez
 * Vite przy budowaniu (osobny plik HTML dla każdej strony, patrz seo/).
 * id `all` to strona główna ze wszystkimi generatorami.
 */
export const SITE_URL = 'https://generatory.devmate.pl'

export const pages = [
  {
    id: 'all',
    path: '/',
    label: 'Wszystkie',
    h1: 'Wygeneruj dane testowe: PESEL, NIP, Regon, Dowody Osobiste',
    title: 'Generator PESEL, NIP, REGON, dowodu osobistego – dane testowe',
    description: 'Generuj losowe identyfikatory do testów: PESEL, numer dowodu osobistego, NIP, REGON, numer paszportu, NRB i UUID. Szybkie i bezpieczne dane testowe dla programistów.',
  },
  {
    id: 'pesel',
    path: '/generator-pesel/',
    label: 'PESEL',
    h1: 'Generator PESEL – losowe numery PESEL do testów',
    title: 'Generator PESEL – losowy, poprawny numer PESEL do testów',
    description: 'Wygeneruj losowy numer PESEL z poprawną cyfrą kontrolną. Wybierz płeć, wiek lub datę urodzenia. Darmowe dane testowe dla programistów i testerów.',
  },
  {
    id: 'dowod',
    path: '/generator-dowodu-osobistego/',
    label: 'Dowód osobisty',
    h1: 'Generator numeru dowodu osobistego do testów',
    title: 'Generator numeru dowodu osobistego – serie i numery do testów',
    description: 'Wygeneruj losowy numer dowodu osobistego (3 litery i 6 cyfr) z poprawną cyfrą kontrolną. Darmowe dane testowe dla programistów i testerów.',
  },
  {
    id: 'nip',
    path: '/generator-nip/',
    label: 'NIP',
    h1: 'Generator NIP – losowe numery NIP do testów',
    title: 'Generator NIP – losowy, poprawny numer NIP do testów',
    description: 'Wygeneruj losowy 10-cyfrowy numer NIP z poprawną cyfrą kontrolną. Darmowe dane testowe dla programistów i testerów, bez wysyłania danych na serwer.',
  },
  {
    id: 'regon',
    path: '/generator-regon/',
    label: 'REGON',
    h1: 'Generator REGON – 9- i 14-cyfrowe numery do testów',
    title: 'Generator REGON – losowy 9- lub 14-cyfrowy numer REGON',
    description: 'Wygeneruj losowy numer REGON (9- lub 14-cyfrowy) z poprawną cyfrą kontrolną. Darmowe dane testowe dla programistów i testerów.',
  },
  {
    id: 'paszport',
    path: '/generator-numeru-paszportu/',
    label: 'Paszport',
    h1: 'Generator numeru paszportu do testów',
    title: 'Generator numeru paszportu – losowy numer paszportu do testów',
    description: 'Wygeneruj losowy numer polskiego paszportu (2 litery i 7 cyfr) z poprawną cyfrą kontrolną. Darmowe dane testowe dla programistów i testerów.',
  },
  {
    id: 'nrb',
    path: '/generator-numeru-konta/',
    label: 'Numer konta',
    h1: 'Generator numeru konta bankowego (NRB / IBAN) do testów',
    title: 'Generator numeru konta bankowego – NRB i IBAN do testów',
    description: 'Wygeneruj losowy 26-cyfrowy numer rachunku bankowego (NRB) lub IBAN z prefiksem PL i poprawną sumą kontrolną, dla wybranego banku. Dane do testów.',
  },
  {
    id: 'uuid',
    path: '/generator-uuid/',
    label: 'UUID',
    h1: 'Generator UUID v4',
    title: 'Generator UUID v4 – losowy identyfikator UUID online',
    description: 'Wygeneruj losowy identyfikator UUID w wersji 4 jednym kliknięciem i skopiuj go do schowka. Darmowe narzędzie dla programistów.',
  },
]

export function findPage(id) {
  return pages.find(p => p.id === id) ?? pages[0]
}

/** Strona, którą wyrenderowano (atrybut data-page ustawiany przy budowaniu HTML). */
export function currentPage() {
  return findPage(typeof document === 'undefined' ? 'all' : document.documentElement.dataset.page)
}
