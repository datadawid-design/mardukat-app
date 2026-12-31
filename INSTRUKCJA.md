# MARDUKAT | Instrukcja wdrożenia bez konta Perplexity

**Adres programu: [datadawid-design.github.io/mardukat-app](https://datadawid-design.github.io/mardukat-app/)**  
Wystarczy przekazać ten adres osobie, która będzie prowadzić ewidencję. Nie potrzeba konta Perplexity, konta GitHub, klucza API ani tokenów.

## Pierwsze uruchomienie

1. Na komputerze lub telefonie otwórz [MARDUKAT](https://datadawid-design.github.io/mardukat-app/) w zwykłym oknie aktualnej przeglądarki. Pierwszy raz połącz się z internetem. Nie korzystaj z trybu prywatnego.
2. Dodaj stronę do zakładek. Do kolejnych sesji wracaj na tym samym urządzeniu, w tym samym profilu przeglądarki i pod tym samym adresem.
3. Na nowym urządzeniu ewidencja jest pusta. Zdjęcia w wyszukiwarce to wzorce modeli, nie pojazdy na stanie. Nie wpływają na przychody ani koszty.
4. Na dole strony wybierz **Dane i kopie**. Ustaw docelową marżę, zapisz ją i sprawdź, czy po odświeżeniu pozostała ustawiona. W ustawieniach znajdziesz również informację o gotowości do pracy offline.
5. Jeśli widzisz **Sesja** zamiast **Moje dane**, trwały zapis jest niedostępny. Przed zamknięciem pobierz kopię JSON. Do stałej pracy wybierz zwykły profil przeglądarki z włączonym zapisem danych witryny.

## Wprowadzanie auta

1. Na pulpicie wybierz **Szukaj modelu** i kliknij właściwe zdjęcie albo użyj **Dodaj pojazd** dla auta spoza katalogu.
2. Wpisz markę, model, numer rejestracyjny, VIN, rocznik, przebieg i pozostałe znane parametry. Nie wpisuj losowego VIN, jeśli jeszcze go nie znasz.
3. Rozróżnij **Datę ostatniego przeglądu** od **Terminu następnego przeglądu**. Dzwonek pokazuje badania i OC zaległe lub przypadające w najbliższych 30 dniach. To alerty w panelu, nie wiadomości SMS.
4. Podaj datę zakupu, cenę brutto oraz osobno transport, naprawy i inne wydatki. Nie doliczaj drugi raz kosztu już ujętego w cenie. Dodaj zdjęcia i notatki, następnie wybierz **Zapisz**.
5. W **Pojazdach** odszukaj auto po rejestracji lub VIN. Aby rozpoznać sprzedaż, zmień status na **Sprzedany**, wpisz ostateczną cenę i datę sprzedaży. Nie usuwaj sprzedanego pojazdu: jest potrzebny w raportach.

## Części, wynajem i decyzje

[Kalendarz wynajmu](https://datadawid-design.github.io/mardukat-app/#rents) pokazuje aktualny status umowy od dnia wydania do dnia zwrotu włącznie. Bursztynowy oznacza rezerwację, niebieski wydanie, zielony zwrot, a różowy anulowanie. Paski w jednym dniu pokazują różne statusy. Liczba pod datą lub obok niej oznacza liczbę wpisów, nie zajętych aut. Anulowane umowy nie blokują terminu.

Wybierz pojazd, kliknij status w legendzie lub przejdź do daty. Powtórne kliknięcie statusu wyłącza filtr. Liczby w legendzie dotyczą umów w miesiącu. Po wybraniu dnia zobaczysz planowane godziny, a formularz nowego wynajmu podpowie daty i wybrany pojazd. Przy kolizji sprawdź inne godziny lub zmień pojazd. Bez zaznaczonego dnia lista i CSV obejmują wszystkie daty.

- **Części:** wprowadź ilość, jednostkowy koszt i cenę sprzedaży jednej sztuki, kod SKU, OEM oraz zgodność z samochodem. Przy sprzedaży części partii podaj sprzedaną ilość. Pozostałe sztuki pozostaną w magazynie.
- **Wynajem:** utwórz rezerwację, wybierz pojazd i terminy, wpisz numer umowy, stawkę, kaucję, rabat i wpłaty. Przy wydaniu wybierz **Wydany**, a przy odbiorze **Zwrócony**. Zapisz stan licznika, paliwa, wyposażenia i szkód, dołącz zdjęcia oraz potwierdź kontrolę. Drukuj protokół z zapisanej karty. Aplikacja blokuje nakładające się rezerwacje.
- **Rozliczenie:** koszt najmu wynika z rozpoczętych dób planu, dopłat i rabatów. Kaucja nie jest przychodem. Faktyczna godzina odbioru nie zmienia automatycznie ustalonej należności. Jeżeli uzgodniono dopłatę, wpisz ją oddzielnie.
- **Decyzje:** zapisz rozważane warianty, budżet, powiązane auto i datę weryfikacji. Po rozstrzygnięciu uzupełnij wynik i zmień etap.

## Jak czytać wyniki

**Finanse → Sprzedaż samochodów** pokazuje ostatni zakończony kwartał kalendarzowy. Liczy tylko samochody ze statusem „Sprzedany” i datą sprzedaży w podanym okresie. Auta kupione wcześniej również są uwzględniane. Koszty nabycia, transportu, napraw i pozostałe wydatki odejmuje się od faktycznej ceny sprzedaży. To wynik handlowy brutto przed podatkami i kosztami stałymi, nie dochód podatkowy ani saldo rachunku.

Przykład obliczenia: sprzedaż za 64 000 zł, zakup za 50 000 zł i naprawy za 2 600 zł oznaczają wynik 11 400 zł i marżę 17,8%. To przykład objaśniający, nie wpis w bazie. Wyniki części i należności z wynajmu sprawdzisz oddzielnie.

**Metryki** zawierają pięć grup po sześć wskaźników:

| Grupa | Co można sprawdzić |
|---|---|
| Sprzedaż | Liczba aut, przychód, koszt sprzedanych aut, wynik, marża, zwrot z kosztu |
| Rentowność | Średnia cena, wynik na aucie, czas do sprzedaży, auta ze stratą, udział sprzedaży osiągających cel, średni koszt napraw |
| Flota | Liczba zakupów, wydatki na zakup, stan pojazdów, kapitał, auta na stanie ponad 90 dni, pilne przeglądy |
| Wynajem | Zakończone umowy, doby, przychód, przychód na dobę, kwota do pobrania, przebieg |
| Części | Liczba sztuk i wartość zapasu, sprzedane sztuki, przychód, wynik, marża |

Wybierz okres i kliknij kartę, aby zobaczyć definicję oraz powiązane wpisy. **Stan na dziś** nie zmienia się przy wyborze dawnego okresu. **Brak danych** oznacza brak podstaw do obliczenia, np. marży przy zerowym przychodzie. Eksport CSV uwzględnia widoczne metryki i filtry. Kalkulator VAT/PCC służy do symulacji, nie zastępuje weryfikacji z księgowością.

## Kopie i przeniesienie danych

**GitHub udostępnia program, nie wspólną bazę danych.** Dwie osoby otwierające ten sam adres na różnych komputerach nie zobaczą wzajemnie swoich wpisów. Praca równoległa na dwóch kopiach może doprowadzić do rozbieżności. Wyznacz jedną kopię główną i jedną osobę odpowiedzialną za zapis.

1. Po pracy wybierz **Dane i kopie → Pobierz kopię JSON**. Zapisz plik z datą na zabezpieczonym nośniku poza przeglądarką. Kopia zawiera zdjęcia i notatki. Nie jest szyfrowana przez program. Nie przesyłaj jej do repozytorium publicznego.
2. Przed zmianą urządzenia wykonaj nową kopię. Na docelowym urządzeniu zabezpiecz wcześniejsze wpisy, jeśli istnieją.
3. Wybierz **Dane i kopie → Wczytaj kopię**, wskaż JSON, porównaj liczbę pozycji i dopiero wtedy kliknij **Zastąp dane**. Import zastępuje bazę, nie łączy dwóch wersji. Plik CSV nie wystarczy do odzyskania danych.
4. Sprawdź pojazdy, zdjęcia, aktywne umowy i wynik kwartalny. Po odświeżeniu strony ponownie sprawdź liczbę pojazdów.

## Gdy coś nie działa

- **Nadal widać „Demo”:** zapisz własne zmiany i kopię, zamknij karty programu, wróć online i ponownie otwórz adres. W razie potrzeby odśwież stronę. Nie kasuj danych witryny.
- **Dane zniknęły:** sprawdź urządzenie, profil przeglądarki, adres i tryb prywatny. W razie potrzeby wczytaj ostatni JSON. Sam link do programu nie odtwarza ewidencji.
- **Wynik pokazuje zero:** upewnij się, że wybrano poprawny zakres, status „Sprzedany” i datę sprzedaży, a nie tylko cenę ofertową. Pusta baza nie jest dowodem na brak rzeczywistych obrotów firmy.
- **Brak internetu:** po potwierdzeniu gotowości offline można korzystać z wcześniej pobranego programu. Zewnętrzne odnośniki wymagają sieci.

Adres do przekazania dalej: [MARDUKAT na GitHub Pages](https://datadawid-design.github.io/mardukat-app/). W samej aplikacji skrócona instrukcja jest dostępna w stopce.
