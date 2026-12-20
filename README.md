# Generator danych testowych – PESEL, NIP, REGON, dowód osobisty

**Aplikacja online: [generatory.devmate.pl](https://generatory.devmate.pl)**

Darmowy generator poprawnych formalnie (z prawidłową sumą kontrolną) numerów
do testowania oprogramowania. Przydaje się przy testach formularzy, walidatorów,
integracji i przy przygotowywaniu danych testowych dla aplikacji, które
przetwarzają polskie identyfikatory.

Wszystko jest liczone w przeglądarce – żadne dane nie są wysyłane na serwer.

## Co można wygenerować

| Identyfikator | Opis |
|---|---|
| **PESEL** | 11 cyfr; data urodzenia (z zakodowanym stuleciem), płeć i cyfra kontrolna. Możliwość wyboru płci, wieku lub daty urodzenia. |
| **Numer dowodu osobistego** | 3 litery i 6 cyfr, cyfra kontrolna liczona z wagami 7-3-1. |
| **NIP** | 10 cyfr, cyfra kontrolna modulo 11. |
| **REGON** | wersja 9- i 14-cyfrowa. |
| **Numer paszportu** | 2 litery i 7 cyfr z cyfrą kontrolną. |
| **NRB / IBAN** | 26-cyfrowy numer rachunku bankowego z sumą kontrolną modulo 97, opcjonalnie z prefiksem `PL` i wybranym bankiem. |
| **UUID** | losowy identyfikator w wersji 4. |

Każdy generator ma też własną stronę, np.
[generator PESEL](https://generatory.devmate.pl/generator-pesel/) czy
[generator NIP](https://generatory.devmate.pl/generator-nip/).
Na stronie głównej są wszystkie naraz.

Kliknięcie **Generuj** kopiuje numer do schowka. Poprzednio wygenerowane wartości
są dostępne pod spodem i też można je skopiować jednym kliknięciem.

> Numery są losowe i służą wyłącznie do testów. Przypadkowo mogą pokrywać się
> z numerami prawdziwych osób lub firm – nie używaj ich jako danych
> rzeczywistych.

## Uruchomienie lokalne

Wymagany Node.js i [pnpm](https://pnpm.io/).

```
pnpm install    # instalacja zależności
pnpm dev        # serwer deweloperski z hot reload (http://localhost:3000)
pnpm build      # wersja produkcyjna w katalogu dist/
pnpm build:zip  # wersja produkcyjna spakowana do random-ids-<wersja>.zip (wersja z package.json)
pnpm test       # testy (Vitest)
pnpm lint       # ESLint
```

Podstrony są zdefiniowane w `src/pages.js`. Przy budowaniu plugin z `seo/`
tworzy dla każdej z nich osobny `index.html` (tytuł, opis, canonical,
statyczny opis z `seo/content.js`) oraz `sitemap.xml`.

## Technologie

[Vue 3](https://vuejs.org/), [Vuetify 4](https://vuetifyjs.com/), [Vite](https://vite.dev/), [Vitest](https://vitest.dev/).

## Podziękowania

Ikona przełącznika motywu: [Material Design Icons](https://pictogrammers.com/library/mdi/)
(Pictogrammers), licencja [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0).

---

Słowa kluczowe: generator PESEL, generator NIP, generator REGON, generator numeru
dowodu osobistego, generator numeru paszportu, generator NRB, generator IBAN,
dane testowe, test data generator, Polish ID generator.
