---
name: add-portfolio-project
description: Dodawaj i aktualizuj prawdziwe projekty w portfolio Dawida. Zastępuj placeholdery, składaj dwujęzyczne opisy projektów i przygotowuj zrzuty, nagrania lub diagramy z działającej aplikacji albo kodu źródłowego.
---

# Dodaj projekt do portfolio

Pracuj nad projektem wskazanym przez Dawida. Skorzystaj z [karty projektu](references/project-brief.md), żeby zebrać informacje i ułożyć treść. Dane potwierdzone w materiałach użytkownika i kodzie wykorzystaj od razu. O nieustaloną rolę, daty lub inne istotne fakty zapytaj, jeśli nie da się ich wiarygodnie ustalić.

Jeżeli użytkownik podał link albo kod, [przygotuj z niego materiały wizualne](references/project-media.md). Najpierw wykorzystaj media przekazane do projektu, jeśli spełniają swój cel. Gdy któregoś z nich brakuje, samodzielnie sprawdź, co da się pokazać na podstawie dostępnych źródeł.

## Stały układ strony

1. **Przegląd.** Zacznij od dużego obrazu, GIF-u lub krótkiego nagrania pokazującego produkt. W projekcie backendowym może to być diagram lub nagranie działania API. Pod materiałem umieść tę samą ikonę lub logo, które pojawia się na widżecie głównym. Obok ikony pokaż nazwę i krótki opis. Pod opisem umieść główny link do demo lub aplikacji, jeśli jest dostępny. GitHub pokaż jako opcjonalny link do publicznego repozytorium. Dalej pokaż rolę Dawida, okres prac, platformy i najważniejsze technologie lub narzędzia.
2. **Problem i rozwiązanie.** Opisz, dla kogo i po co powstał projekt oraz jak rozwiązanie odpowiada na tę potrzebę. Problem i rozwiązanie mogą mieć osobne śródtytuły, ale w spisie treści tworzą jeden rozdział.
3. **Mój wkład.** Podaj 1–3 konkretne decyzje, funkcje lub elementy dostarczone przez Dawida. Pilnuj różnicy między jego wkładem a pracą całego zespołu.

Po rdzeniu dobierz kolejność i liczbę rozdziałów do projektu. Architektura, kluczowy przepływ użytkownika, decyzje techniczne, dodatkowe demo, rezultaty i plany są opcjonalne. Podaj tylko potwierdzone rezultaty. W „Co dalej” uwzględnij konkretne następne kroki, jeśli są znane.

Użyj czarno-białej oprawy i pikselowych detali portfolio w obu motywach. Logo, obrazy i nagrania zachowują kolory produktu. Rozdziały i opisy muszą mieć wersje PL i EN.

## Integracja z portfolio

- Zacznij od istniejącego kodu w `journey-mockup/`. Obecnie `index.html` zawiera dane, szablon i rejestrację paneli, widżety, podglądy i mapę adresów. `preferences.js` obsługuje PL/EN, a `motion.js` przewijanie paneli i interakcje widżetów. Przy wymianie placeholdera sprawdź wszystkie te punkty. Podgląd na stronie głównej ma pokazywać ten sam projekt co panel.
- Przy pierwszym prawdziwym projekcie przygotuj wspólny renderer. Kolejne projekty dodawaj jako dane, z kolejnością i zawartością rozdziałów określonymi dla danego projektu. Jeżeli liczba projektów się zmienia, sprawdź pozycje paneli i mapowanie nawigacji, zwłaszcza adresy `#about` i `#contact`. Zachowaj możliwość uruchomienia statycznego mockupu.
- Na desktopie daj pionowy spis głównych rozdziałów po prawej z pikselowym znacznikiem aktualnego rozdziału. Na telefonie umieść rozwijany spis po metadanych. Aktywacja pozycji przewija wewnątrz panelu i pozostawia adres bez zmian.
- Przypisz projektowi unikatowy, stabilny adres `#slug`, wspólny dla obu języków. Kliknięcie widżetu animuje przejście kamery. Wejście z linku i odświeżenie pokazują od razu początek projektu. Wstecz i Dalej obsługują przejścia między panelami. Zachowaj główną pod adresem bez fragmentu oraz istniejące adresy sekcji.

## Sprawdź gotowy projekt

Sprawdź widżet, podgląd, logo i linki. Otwórz adres projektu bezpośrednio, odśwież go z przewiniętej pozycji oraz sprawdź Wstecz i Dalej. Przejdź do rozdziału z obu wersji spisu i upewnij się, że fragment adresu się nie zmienia. Sprawdź lekkie i ciemne tło, PL i EN, klawiaturę, wąski ekran oraz ładowanie mediów. Przedstaw wynik w lokalnym mockupie do oceny.
