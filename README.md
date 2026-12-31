# Mardukat

[Otwórz Mardukat](https://datadawid-design.github.io/mardukat-app/) lub przeczytaj [instrukcję wdrożenia bez konta Perplexity](INSTRUKCJA.md). To publiczna dystrybucja lokalnego programu ewidencyjnego. Nie ma sklepu, rozliczeń płatności, formularza dla klientów ani wspólnego serwera danych.

## Kalendarz wynajmu

Filtr pojazdu jest zapamiętywany w tej przeglądarce także po odświeżeniu. Aby wyłączyć zapamiętany filtr, wybierz „Wszystkie pojazdy” albo „Wyczyść filtry” w zakładce Wynajem. Wybór nie jest częścią kopii JSON. W trybie sesji bez trwałego zapisu działa tylko do zamknięcia lub odświeżenia strony.

[Otwórz kalendarz](https://datadawid-design.github.io/mardukat-app/#rents). Bursztynowy oznacza rezerwację, niebieski wydanie, zielony zwrot, a różowy anulowanie. Kolor pokazuje bieżący status umowy od planowanego wydania do dnia zwrotu włącznie. Przy kilku statusach zobaczysz kilka pasków. Liczba w komórce obejmuje wszystkie pasujące wpisy, także anulowane. Nie jest to liczba zajętych aut.

Wybierz status w legendzie lub pojazd nad kalendarzem. Liczniki w legendzie pokazują umowy w miesiącu, a nie liczbę dób. Wybierz dzień, żeby przejrzeć plan i utworzyć umowę z podpowiedzianym terminem. Godziny w planie są godzinami umownymi. Alert o kolizji uwzględnia także umowy ukryte przez filtry. Bez zaznaczonego dnia lista i CSV obejmują wszystkie daty.

## Monitor rynku

### Szybki wybór i porównania

- [Ciężarówki poniżej mediany](https://datadawid-design.github.io/mardukat-app/#okazje): kliknij szybki filtr, aby wyświetlić wszystkie tańsze pojazdy, również odchylenia co najmniej 40%. W dodatkowych filtrach możesz te ostatnie ukryć, określić minimalną różnicę procentową i liczbę porównań, ograniczyć rocznik, przebieg, VAT i rodzaj linku. Kwota różnicy to mediana minus cena, nie przewidywany zysk.
- W sekcji „Kampery z Facebooka i Instagrama” wybierz platformę oraz okres 7 lub 30 dni. Wpisy z niepełną datą trafiają wyłącznie do archiwum. Data indeksowania nie jest datą publikacji. Podgląd obejmuje dostępne publicznie wyniki, nie całe platformy.
- [Koszt wynajmu](https://datadawid-design.github.io/mardukat-app/#konkurencja): porównaj kalkulację za 1 do 90 dni w jednym sezonie, koszt za dobę, jednorazowe dopłaty, kaucję oraz własną wycenę. Dla Van Monster nie ma potwierdzonej stawki, więc porównanie liczbowe obejmuje D-Kamp i WypozyczalniaKampery.pl. Otwórz nazwę firmy, by sprawdzić warunki. Przed podpisaniem umowy potwierdź stawkę i dostępność.

- [Okazje](https://datadawid-design.github.io/mardukat-app/#okazje): wyszukiwarka, filtry, karty porównawcze i CSV. Nazwa serwisu prowadzi do konkretnej oferty lub do listy wyników, zgodnie z podpisem. Rozwiń medianę, żeby zobaczyć pozostałe ceny. Gwiazdki są lokalne i nie należą do kopii ewidencji.
- [Konkurencja](https://datadawid-design.github.io/mardukat-app/#konkurencja): warunki z ofert firm w Polsce i za granicą. Osobno przedstawiono propozycje testów, a nie udowodnioną skuteczność tych działań.
- Zestaw publicznych danych rynkowych jest aktualizowany przez zadanie w Perplexity co dwa dni. Samo przeglądanie na GitHub Pages nie wymaga konta Perplexity. Przycisk „Pobierz dane” odczytuje ostatni dostępny zestaw, nie uruchamia nowej analizy. Przy braku sieci sprawdź datę kopii.
- Próg 10% jest filtrem roboczym, nie wyceną rzeczoznawcy. Nie zakładaj, że wszystkie ogłoszenia są nadal aktualne lub że tańszy samochód jest w takim samym stanie. Nie uwzględniamy kosztów importu i napraw. Katalog 30 kanałów nie jest audytowanym rankingiem zasięgu. Stan odczytu każdego źródła można sprawdzić w panelu.

## 20 dodatkowych usprawnień

| Nr | Okazje i analiza cen | Nr | Wpisy społecznościowe i koszt najmu |
|---|---|---|---|
| 1 | Osobny skrót do kamperów poniżej mediany | 11 | Wybór Facebooka lub Instagrama |
| 2 | Różnica kwotowa względem mediany w walucie ogłoszenia, również w CSV | 12 | Okna 7 i 30 dni liczone od publikacji, nie indeksacji |
| 3 | Minimalna różnica procentowa | 13 | Archiwum z wyraźnym oznaczeniem niepełnych dat |
| 4 | Minimalna wielkość próby porównawczej | 14 | Oddzielny eksport CSV przefiltrowanych wpisów |
| 5 | Minimalny rocznik | 15 | Kalkulator dla 1–90 dni i skróty 7, 10, 11, 14 |
| 6 | Maksymalny przebieg z pominięciem braków | 16 | Wybór sezonu i kontrola minimalnego okresu najmu |
| 7 | Filtry netto, brutto i niepodanego VAT | 17 | Koszt jednej doby po doliczeniu opłaty serwisowej |
| 8 | Ukrywanie podejrzanie dużych odchyleń od mediany | 18 | Kaucja i łączny wydatek oddzielone od kosztu usługi |
| 9 | Bezpośrednie odnośniki łączone z pozostałymi filtrami | 19 | Porównanie własnej stawki i opłat z D-Kamp |
| 10 | Sortowanie według różnicy procentowej lub liczby porównań | 20 | Eksport kalkulacji CSV z datami i źródłami |

## Pierwsze użycie

1. Otwórz aplikację w aktualnej przeglądarce w zwykłym profilu. Na nowym urządzeniu zaczynasz od pustej ewidencji. Aktualizacja zachowuje istniejące własne dane. W formularzu pojazdu znajdziesz numer rejestracyjny, datę ostatniego przeglądu i termin następnego.
2. Wyszukaj model lub dodaj dowolny pojazd. Pozycje w katalogu zawierają fotografie referencyjne, nie zdjęcia konkretnego egzemplarza. Własne zdjęcia zastępują miniaturę. Dodawaj koszty w PLN brutto. Marża handlowa to wynik przed podatkami podzielony przez przychód.
3. Aby rozpoznać sprzedaż, ustaw status „Sprzedany”, cenę i datę. W magazynie przy sprzedaży części zapasu pozostałe sztuki zostają w osobnej pozycji.
4. Dla wynajmu wybierz auto i termin. Przy zmianie statusu na „Wydany” lub „Zwrócony” wypełnij odpowiedni protokół. Cena opiera się na rozpoczętych dobach planu w czasie lokalnym, bez kaucji. Zmiana faktycznych godzin nie zmienia automatycznie uzgodnionej ceny.
5. Wybierz **Finanse** dla raportu sprzedaży aut w poprzednim kwartale lub **Metryki** dla 30 wskaźników, porównań i eksportu CSV.
6. Wybierz **Dane i kopie → Pobierz kopię JSON** po każdej sesji. Przeniesienie na nowy komputer: wczytaj plik do własnej ewidencji. Import zastępuje, nie scala. Eksport CSV nie zawiera zdjęć i nie zastępuje kopii.

## Prywatność

GitHub dostarcza pliki aplikacji. Wpisy i zdjęcia użytkownika nie trafiają do repozytorium. Program korzysta z lokalnych plików przeglądarki w obrębie domeny, nie z konta w chmurze. Jeśli pojawi się komunikat „Tryb sesji”, przed zamknięciem pobierz kopię. Usunięcie danych witryny, wymiana urządzenia lub profil prywatny mogą spowodować utratę lokalnego zapisu. Chroń urządzenie, profil i niezaszyfrowane kopie, używaj identyfikatorów umów zamiast danych klientów. Nie wysyłaj kopii do publicznych zgłoszeń. Pierwsze otwarcie wymaga internetu. Gotowość offline sprawdzisz w ustawieniach.

## Zakres obliczeń

Estymator k-NN wymaga 3 do 5 zbliżonych, sprzedanych egzemplarzy tej samej marki, modelu i typu. Podobieństwo uwzględnia rok i przebieg. Estymator nie korzysta z ogłoszeń, nie odróżnia wszystkich wersji i nie zastępuje wyceny.

Kalkulator pomocniczy dla krajowej sprzedaży używanego auta, nie porada księgowa. Sprawdź dokumenty i przepisy w dniu sprzedaży: [stawki VAT](https://podatki.gov.pl/podatki-firmowe/vat/stawki-i-limity), [warunki art. 120](https://eureka.mf.gov.pl/informacje/podglad/671705), [wydatki dodatkowe](https://eureka.mf.gov.pl/informacje/podglad/481681), [PCC, materiał archiwalny MF](https://podatki-arch.mf.gov.pl/pcc-sd/rozliczenie-podatku-pcc-od-kupna-samochodu/). Interpretacje indywidualne dotyczą opisanych stanów faktycznych.

## Prawa do materiałów

[Autorzy i oryginały fotografii](licenses/photos.json) z Wikimedia Commons. Zmniejszono rozdzielczość i przekonwertowano do WebP, miniatury mogą być kadrowane. Każde zdjęcie zachowuje wskazaną licencję: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), [CC BY-SA 3.0 DE](https://creativecommons.org/licenses/by-sa/3.0/de/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [CC0](https://creativecommons.org/publicdomain/zero/1.0/) lub warunki strony oryginału. Tło i tekstura powstały z pomocą AI. Licencje bibliotek i fontów znajdują się w katalogu licenses.
