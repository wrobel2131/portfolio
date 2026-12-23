---
name: add-portfolio-project
description: Dodawaj i aktualizuj prawdziwe projekty w portfolio Dawida. Używaj wspólnego szablonu PL/EN, pozyskuj ekrany aplikacji, nagrania i diagramy na podstawie działającego produktu lub jego kodu.
---

# Dodaj projekt do portfolio

Pracuj nad projektem wskazanym przez Dawida. Uzupełnij [kartę projektu](references/project-brief.md) na podstawie jego informacji, repozytorium i działającego produktu. Zapytaj o istotne fakty tylko wtedy, gdy nie da się ich wiarygodnie ustalić. Rozdziel wkład Dawida od pracy zespołu. Zanim opiszesz funkcję, płatny plan lub limit, sprawdź aktywną implementację, w tym najnowsze migracje i konfigurację. Rozróżnij zamysł, działanie wersji demonstracyjnej i potwierdzony wynik.

Przygotuj [materiały wizualne](references/project-media.md). Preferuj potwierdzone materiały Dawida. Brakujące ujęcia wykonaj na dostępnej stronie lub w lokalnej kopii aplikacji z danymi demonstracyjnymi. Zadbaj o PL i EN w opisach, podpisach, tekstach alternatywnych, tabelach i diagramach.

## Wspólny szablon

1. **Otwarcie.** Na desktopie umieść po lewej logo z widżetu, dużą nazwę, krótki opis i główny link do aplikacji lub demo. GitHub dodaj opcjonalnie dla publicznego kodu. Po prawej daj duży obraz, przepływ lub grupę telefonów. Na telefonie pokaż najpierw produkt, potem jego nazwę z logo, opis i link. Zachowaj istniejący nagłówek z powrotem do strony głównej i ustawieniami. Nie dodawaj przełącznika projektów.
2. **Metadane.** Po wyraźnej przerwie pokaż rolę, okres, platformę i status. Technologie ułóż niżej w osobnym wierszu, z nazwami i gładkimi ikonami. Nie używaj ramek, kafelków technologii ani separatorów. Zachowaj odstępy wspólnego arkusza między otwarciem, metadanymi i rozdziałami.
3. **Problem i rozwiązanie.** Jeden rozdział, dwie krótkie kolumny tekstu, na telefonie jedna pod drugą. W aplikacjach mobilnych ekrany zostaw do prezentacji funkcji. Dla sklepu można pokazać równoważne widoki desktopowe i mobilne pod tekstem.
4. **Mój wkład.** Podaj 1–3 konkretne decyzje, funkcje lub części produktu dostarczone przez Dawida.
5. **Dalsze rozdziały.** W aplikacjach zacznij od funkcji w kolejności korzystania z produktu. Dla każdej przygotuj krótki opis, demonstrację i, gdy potrzebne, wyśrodkowany ekran z krótkimi opisami po obu stronach. Łącz tekst bezpośrednio z kontrolką cienką strzałką ze schodkowym grotem, bez obwódek, liczb i osobnej legendy. Na małym ekranie użyj przełączanych pojedynczo wskazówek. Dalej pokaż monetyzację, porównanie dostępów i limitów, a na końcu stronę internetową lub staging, jeśli istnieją. Testowanie API opisz w osobnym rozdziale przed stroną. Pokaż użycie strony w krótkiej pętli. Diagramy prowadź pionowo na każdej szerokości. Wyśrodkuj strzałki względem całych kroków bez ramek. Dla innych produktów dopasuj kolejność do projektu. Pokaż np. zweryfikowany proces wtyczki lub produkcji, sprzęt, próby materiałowe, architekturę lub rezultaty.

Stosuj kolory produktu w jasnym i ciemnym motywie, neutralne tło dla Dogklejek. Zachowaj typografię portfolio, schodkowy przycisk i pikselowy wskaźnik aktywnego rozdziału. Prawy spis treści pozostaje prosty, bez maskotki i pionowej kreski. Na telefonie użyj rozwijanego spisu po metadanych. Zdjęcia i zrzuty pozostają nieruchome przy najechaniu i fokusie. Animuj tylko demonstracje i przebieg procesu. Obsłuż ograniczenie ruchu.

## Integracja

- Pracuj w `journey-mockup/`. Projekt zapisuj w osobnym `<slug>-case.js` jako dane i słownik PL. Wczytaj plik przed `preferences.js`, zarejestruj tłumaczenia oraz projekt w `index.html`. Używaj szablonu `case-template`, renderera `project-cases.js`, prezentacji `case-visuals.js` i `case-process.js` oraz stylów `project-cases.css`. Wzory znajdziesz w `amedare-case.js`, `spoove-case.js` i `dogklejki-case.js`.
- Ustaw `background.light`, `background.dark`, `technologies` i `media`. Rozdziały `chapters` mają unikatowe `id`, `title` i opcjonalne `paragraphs`, `sources`, `photos`, `phones`, `guide`, `features`, `steps`, `comparison`, `equipment`. Pola i zasady kadrów opisuje instrukcja materiałów. Kolejność rozdziałów określaj w danych.
- Sprawdź widżet, podgląd i panel. Przy zmianie liczby projektów dopasuj położenia paneli, odnośniki oraz mapowanie sekcji. Zachowaj stronę główną bez fragmentu, adresy `#about`, `#contact` i unikatowy `#slug` niezależny od języka. Kliknięcie widżetu uruchamia kamerę. Bezpośrednie wejście i odświeżenie pokazują początek projektu. Spis przewija panel bez zmiany adresu. Zachowaj działanie statyczne bez serwera.

## Kontrola przed oddaniem

Sprawdź widżet, logo i linki, bezpośrednie wejście, odświeżenie po przewinięciu, Wstecz i Dalej. Przejdź do rozdziału z obu spisów, również klawiaturą. Przetestuj PL/EN, jasny i ciemny motyw, ograniczony ruch i wąski ekran. Obejrzyj wszystkie klatki, krawędzie telefonów, położenie strzałek i podpisów. Upewnij się, że nie ma brakujących plików, poziomego przewijania ani przesunięć zdjęć po najechaniu. Przedstaw lokalny mockup i wskaż, które materiały pochodzą z demonstracji lub czekają na zdjęcia.
