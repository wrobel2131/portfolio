---
name: add-portfolio-project
description: Dodawaj i aktualizuj projekty w portfolio Dawida. Stosuj wspólny szablon PL/EN z Dogklejek, Spoove i Amedare, w tym demonstracje interakcji, ekrany z objaśnieniami, diagramy i testy lokalnej makiety.
---

# Dodaj lub zaktualizuj projekt portfolio

## Zanim zaczniesz

1. Przeczytaj `AGENTS.md`, sprawdź stan Git i utwórz osobną gałąź lub worktree. Zachowaj istniejące zmiany użytkownika. Przy równoległych pracach scal wyniki w jednej makiecie.
2. Uzupełnij [kartę projektu](references/project-brief.md) na podstawie materiałów Dawida, produktu i repozytorium. Pytaj tylko o istotne braki. Sprawdź bieżący kod, konfigurację i migracje przed opisaniem funkcji, płatności lub limitów. Oddziel wkład Dawida od pracy zespołu.
3. Dobierz wzorzec z `journey-mockup/`. W `spoove-case.js` zobacz pełne przepływy, edycję, porównanie planów i panel API. W `amedare-case.js` sprawdź sekwencje dotknięć, zapis danych i prezentację strony. W `dogklejki-case.js` znajdziesz sklep, procesy, sprzęt i zdjęcia z pracowni. Wybierz elementy właściwe dla produktu.
4. Przeczytaj [instrukcję materiałów](references/project-media.md). Przygotuj treści PL i EN, również dla tekstów alternatywnych, wskazówek, tabel, diagramów i podglądów. Pisz konkretnie o działaniu produktu, decyzjach technicznych i ich powodach. Zaznacz, gdzie pokazujesz symulację.

## Wspólny układ

- **Otwarcie.** Na desktopie daj po lewej wspólne logo z widżetu, dużą nazwę, krótki opis i główny link, po prawej duży materiał. Na telefonie pokaż produkt jako pierwszy. W układzie pionowym zachowaj wspólne 44 px odstępu między materiałem a blokiem z nazwą, opisem i przyciskiem. Dla aplikacji wybierz trzy różne pełne ekrany w ramkach iPhone’a, np. onboarding, główny widok i rezultat. Dla strony lub sklepu pokaż krótki przebieg korzystania. Link do GitHub dodaj tylko przy publicznym kodzie.
- **Strzałki i gesty.** Użyj wspólnego `renderGuide` i uporządkuj `points` w kolejności czytania. Na wąskim ekranie połącz strzałkę ze środkiem podpisu. Przesunięcie w lewo pokazuje kolejną wskazówkę, w prawo poprzednią. Zachowaj też przyciski i pionowe przewijanie strony.
- **Metadane.** Po wyraźnej przerwie pokaż rolę, okres, platformę i status. Technologie z nazwami i gładkimi ikonami umieść poniżej. Stosuj wspólne odstępy `--chapter-gap` między otwarciem, metadanymi i rozdziałami. Unikaj separatorów i osobnych kafelków.
- **Problem i rozwiązanie.** Dwie krótkie kolumny tekstu, na telefonie jedna pod drugą. W aplikacjach zostaw tę sekcję bez zdjęć. W sklepie można pod nią pokazać widoki desktopowe oraz mobilne.
- **Mój wkład.** Opisz 1–3 konkretne decyzje, funkcje lub części produktu dostarczone przez Dawida.
- **Styl i nawigacja.** Zachowaj kolory strony głównej i dotychczasowe widżety. Tło projektu ogranicz do jego panelu w obu motywach. Zachowaj typografię portfolio, schodkowy przycisk i pikselowy znacznik aktywnego rozdziału. W nagłówku zostaw powrót i ustawienia, bez linków między projektami. Prawy spis treści ma być bez maskotki i pionowej kreski. Na telefonie użyj rozwijanego spisu po metadanych. Zdjęcia i zrzuty pozostają nieruchome po najechaniu i uzyskaniu fokusu.

## Rozdziały po opisie wkładu

Pomiń elementy, których produkt nie ma. Zachowaj kolejność wynikającą z korzystania z produktu.

1. **Funkcje aplikacji.** Najpierw pokaż sposoby logowania. Przy prostym wyborze wystarczy ekran ze strzałkami. Dalej pokaż onboarding i główne zadania. Każdy przepływ przedstaw krótkim opisem i zapętloną demonstracją interakcji, a pod nią umieść statyczny ekran z bezpośrednimi objaśnieniami. Nie powtarzaj identycznego ujęcia. Przy dłuższym onboardingu zestaw obok siebie powiązane etapy.
2. **Widoki szczegółowe.** Pokaż też wynik działania, np. listę rozmów i otwarty czat, profil i faktyczny formularz edycji przed ustawieniami. Długi formularz podziel na kolejne pełne kadry. Wyjaśnij pola edytowalne, dane tylko do odczytu, dodawanie, zmianę dat, wykresy i zapis, jeśli występują. W ustawieniach uwzględnij wszystkie widoczne akcje, również pomoc, dokumenty, wylogowanie i ofertę planu na dole.
3. **Sklep i produkcja.** Pokaż te same zadania na desktopie i telefonie. Wyjaśnij działanie wtyczki lub integracji na podstawie kodu, w tym zdarzenie wyzwalające, warunki, zmianę stanu i wyjątki. Osobno pokaż kolejne czynności produkcyjne. Użyj pionowych diagramów. Gdy pasują, dodaj sprzęt jako widżety i zakończ zdjęciami prób materiałowych.
4. **Monetyzacja i dane.** Zweryfikuj nazwy planów, okres próbny, rozliczenia i zachowanie po wygaśnięciu. Pokaż próbę użycia funkcji płatnej, ekran oferty oraz różnice dostępów i limitów. W porównaniu ekranów podpisz tylko plany. Użyj wspólnej tabeli z pikselowymi narożnikami. Gdy ma to znaczenie, opisz osobno przechowywanie danych na urządzeniu, backend oraz rolę usług zewnętrznych.
5. **Testowanie API.** Przed stroną internetową dodaj osobny rozdział, jeśli repozytorium potwierdza taki sposób pracy. Nazwij używane narzędzia i pokaż konkretny scenariusz. Dla panelu z logowaniem pokaż wejście i pełny widok po zalogowaniu z zakładkami, przykładowym żądaniem i odpowiedzią. Oznacz symulowaną sesję. Opisuj testy wydajnościowe tylko wtedy, gdy masz na nie dowody.
6. **Website / Strona internetowa.** Jeśli produkt ma osobną stronę, zakończ tym rozdziałem. Tytuł i pozycja w spisie to dokładnie `Website` i `Strona internetowa`. Domenę umieść w linku. Pokaż jedną pętlę korzystania ze strony, np. przewijanie, zmianę motywu lub języka i przejście przez dokumenty oraz pomoc. Dla stagingu dodaj krótką informację i właściwy link. Pokaż działającą stronę z dostępnego podglądu lub lokalnej kopii, pomiń ekran bramki dostępu.

## Integracja

- W `journey-mockup/<slug>-case.js` zapisz dane i słownik PL. Skrypt wczytaj z `defer` w `index.html` przed `portfolio.js`. Słownik dołącz w `initialize()` w `preferences.js`, a obiekt projektu w tablicy `projects` w `portfolio.js`. Uważaj na kolizje kluczy we wspólnym słowniku.
- Korzystaj z `case-template`, `project-cases.js`, `case-visuals.js`, `case-process.js` i `project-cases.css`. Uzupełnij `slug`, `title`, `category`, `status`, `summary`, `logo`, `background.light`, `background.dark`, `media`, `links`, `facts`, `technologies`, `problem`, `solution`, `contribution` oraz `chapters`. Rozdział ma unikatowe `id`, `title` i potrzebne bloki. Kolejność rozdziałów i funkcji ustalaj w danych.
- Dodaj w `index.html` do nawigacji Muzeum (`.case-items`) odnośnik projektu z logo w `.hotspot-art`, `href="#slug"` i `data-go`. Wpisz nazwę projektu w `alt` logo. Zostaw samą ikonę z pikselowymi narożnikami. Nazwę i kategorię pokazuj w podglądzie. Dla aplikacji mobilnych użyj wspólnej kategorii `Mobile app` (PL „Aplikacja”).
- Utrzymaj kolejność zgodną z tablicą `projects`. Strona główna prowadzi do Muzeum przez przycisk z podglądem. Widżety projektów umieszczaj wyłącznie w Muzeum. Dopasuj pozycje na płótnie w `portfolio.js` i sprawdź indeksy sekcji w HTML, `portfolio.js` i `museum.js`.
- Zachowaj adres główny bez fragmentu, `#about`, `#contact`, `#projects` i stabilny `#slug` w obu językach. Kliknięcie widżetu uruchamia kamerę. Spis przewija panel bez zmiany adresu. Grafiki podglądu wczytuj przy pierwszym podglądzie, a pełną treść przy wejściu w projekt. Makieta musi działać także lokalnie z `index.html` bez serwera.

## Kontrola i przekazanie

Przejdź [listę kontroli](references/verification.md). Zapisz kod i potrzebne media w Git, sprawdź czystą kopię commita i podaj link do jednej kompletnej makiety, gałąź, skrót commita, zakres symulacji i pozostałe braki. Scalaj do main i publikuj zgodnie z poleceniem użytkownika.
