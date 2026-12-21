/**
 * Statyczne opisy generatorów (HTML), wstawiane do strony przy budowaniu.
 * Na stronie głównej każdy opis jest kartą w siatce, na podstronie generatora
 * jest wstępem pod aplikacją. `uses` pojawia się tylko na podstronie.
 */
export const generatorContent = {
  pesel: {
    name: 'Generator PESEL',
    body: `
      <p>
        PESEL to 11-cyfrowy numer ewidencyjny. Pierwsze 6 cyfr to data urodzenia w formacie
        <code>RRMMDD</code>, przy czym stulecie jest zakodowane w miesiącu (np. dla osób urodzonych
        po 2000 roku do miesiąca dodaje się 20). Dziesiąta cyfra określa płeć: parzysta oznacza
        kobietę, nieparzysta mężczyznę. Ostatnia cyfra jest kontrolna i wylicza się ją z wagami
        <code>1-3-7-9</code>.
      </p>
      <p>W ustawieniach wybierzesz płeć oraz wiek albo konkretną datę urodzenia, np. aby przetestować walidację pełnoletności.</p>`,
    uses: `
      <p>
        Testowy PESEL przydaje się przy sprawdzaniu walidacji formularzy rejestracji, rozpoznawania płci
        i wieku na podstawie numeru, obsługi osób urodzonych w XXI wieku (miesiąc powiększony o 20)
        oraz przy wypełnianiu testowych baz danych klientów czy pacjentów.
      </p>`,
  },
  dowod: {
    name: 'Numer dowodu osobistego',
    body: `
      <p>
        Numer dowodu osobistego składa się z trzyliterowej serii i sześciu cyfr, np. <code>ABC123456</code>.
        Pierwsza cyfra po serii jest cyfrą kontrolną, liczoną z wartości liter i cyfr z wagami
        <code>7-3-1</code>. Generator podaje poprawny numer z prawidłową cyfrą kontrolną.
      </p>`,
    uses: `
      <p>
        Przydaje się do testowania formularzy weryfikacji tożsamości, procesów KYC, umów i wniosków
        online, a także walidatorów, które sprawdzają serię i cyfrę kontrolną dowodu.
      </p>`,
  },
  nip: {
    name: 'Generator NIP',
    body: `
      <p>
        NIP (numer identyfikacji podatkowej) ma 10 cyfr. Ostatnia z nich jest cyfrą kontrolną,
        wyliczaną jako suma iloczynów pierwszych dziewięciu cyfr i wag <code>6-5-7-2-3-4-5-6-7</code>
        modulo 11. Generator pomija kombinacje, dla których wynik wynosi 10, bo taki NIP jest niepoprawny.
      </p>`,
    uses: `
      <p>
        Testowy NIP przydaje się w systemach fakturowania, sklepach internetowych (zakup na firmę),
        formularzach B2B i integracjach księgowych, wszędzie tam, gdzie numer musi przejść walidację
        sumy kontrolnej.
      </p>`,
  },
  regon: {
    name: 'Generator REGON',
    body: `
      <p>
        REGON to numer w krajowym rejestrze podmiotów gospodarki narodowej. Generator tworzy
        9-cyfrowy REGON (dla firm i instytucji) oraz 14-cyfrowy REGON (dla ich jednostek lokalnych).
        Oba warianty mają poprawną cyfrę kontrolną. Wariant wybierasz przyciskami <strong>9 cyfr</strong> i <strong>14 cyfr</strong> obok przycisku Generuj.
      </p>`,
    uses: `
      <p>
        Przydaje się przy testowaniu formularzy danych firmy, rejestracji kontrahentów i systemów,
        które muszą obsłużyć zarówno 9-, jak i 14-cyfrowy numer REGON.
      </p>`,
  },
  paszport: {
    name: 'Numer paszportu',
    body: `
      <p>
        Polski numer paszportu składa się z dwóch liter i siedmiu cyfr, np. <code>AB1234567</code>.
        Pierwsza cyfra jest cyfrą kontrolną, wyliczaną z wartości liter i pozostałych cyfr z wagami
        <code>7-3-1</code>.
      </p>`,
    uses: `
      <p>
        Przydaje się do testowania rezerwacji podróży, formularzy dla cudzoziemców i obywateli,
        procesów weryfikacji tożsamości oraz walidatorów numeru paszportu.
      </p>`,
  },
  nrb: {
    name: 'Numer rachunku bankowego (NRB / IBAN)',
    body: `
      <p>
        NRB ma 26 cyfr: 2 cyfry kontrolne, 8 cyfr numeru rozliczeniowego banku i 16 cyfr numeru
        rachunku. Cyfry kontrolne są liczone algorytmem modulo 97, takim samym jak w numerze IBAN.
        W ustawieniach wybierzesz bank (np. PKO BP, Pekao, mBank, ING, Santander) i to, czy numer ma
        mieć prefiks kraju <code>PL</code>.
      </p>`,
    uses: `
      <p>
        Testowy numer konta przydaje się przy testowaniu przelewów, płatności, zwrotów, formularzy
        z danymi do wypłaty i rozpoznawania banku na podstawie numeru rozliczeniowego.
      </p>`,
  },
  uuid: {
    name: 'Generator UUID',
    body: `
      <p>
        UUID w wersji 4 to losowy, 128-bitowy identyfikator zapisywany jako 36 znaków, np.
        <code>3f2b8c1e-9a4d-4c6b-8e2f-1a7d5c9b0e34</code>. Przydaje się jako klucz w bazie danych,
        identyfikator żądania albo dane w testach API.
      </p>`,
    uses: `
      <p>
        Wygenerowany UUID od razu trafia do schowka, więc wygodnie wkleisz go do zapytania SQL,
        pliku z danymi testowymi, kolekcji w Postmanie czy testu automatycznego.
      </p>`,
  },
}
