# Kontrola gotowej makiety

Wykonaj sprawdzenia dotyczące danego projektu i wspólnych elementów. Napraw znalezione błędy. W podsumowaniu oddziel wykonane testy od niedostępnych.

## Przed commitem

- Przejrzyj `git status --short`, różnice i listę nowych plików. Sprawdź, czy repozytorium zawiera wszystkie plakaty, klatki, filmy, ikony i tłumaczenia. Wyklucz pliki robocze, dane prywatne, klucze i adresy z tokenami.
- Porównaj stronę główną z wersją wyjściową w obu motywach. Sprawdź podgląd Muzeum na przycisku projektów. W Muzeum sprawdź położenie ikon i narożników, dostępne nazwy odnośników oraz otwarcie każdego projektu. Nazwa i kategoria mają być widoczne w podglądzie po najechaniu, uzyskaniu fokusu klawiaturą lub przytrzymaniu palcem. Nie zmieniaj globalnej palety przy dopasowaniu tła projektu.
- Otwórz adres z fragmentem, przewiń i odśwież. Początek projektu powinien być widoczny. Sprawdź powrót, Wstecz, Dalej, About i Contact. Oba spisy treści mają działać także klawiaturą, podświetlać aktywną pozycję i zachowywać adres projektu.
- Sprawdź PL i EN, jasny i ciemny motyw, zmianę języka w trakcie pokazu oraz ograniczenie ruchu. Przetestuj telefon, tablet i desktop, np. szerokości 320, 390, 720, 768, 1024 i 1400 px. Sprawdź przełamanie spisu, tytuły, odstępy, tabelę i brak przewijania w poziomie.

## Oględziny materiałów

- W Safari na Macu obejrzyj w normalnym tempie przejście ze strony głównej do Muzeum i powrót. W trakcie ruchu pod nagłówkiem nie powinien pojawiać się pusty ekran. W obu motywach przeciągnij każdą ikonę poza kolumnę i sprawdź, czy pod ikoną ani na blacie nie ma cienia projektu.
- Obejrzyj otwarcie i wszystkie galerie. Sprawdź pełne ramki telefonów, brak obcięcia paska stanu i dolnych kontrolek, jednolite wymiary oraz brak ruchu zwykłych zdjęć po najechaniu.
- W Chrome i WebKit sprawdź w obu motywach linie obok telefonu i groty na jasnych oraz ciemnych obszarach zrzutu. Jeśli masz dostęp do Safari, sprawdź je także bezpośrednio. Skontroluj oba języki, kolizje tekstu i trafienie w przyciski. Na telefonie i tablecie (także 768 i 820 px) sprawdź, czy linia kończy się nad środkiem podpisu jedno- i wielowierszowego. Przy szerokim kontenerze zachowaj podpisy po bokach.
- Przesuń palcem w lewo i w prawo w każdym przewodniku. Jeden gest zmienia wskazówkę o jedną pozycję, również na granicy listy. Sprawdź przyciski, zgodność grotu z opisem po zmianie języka, pionowe przewijanie i powiększanie. Sprawdź odstęp 44 px pod otwierającym materiałem na telefonie oraz powrót do koloru strony głównej w pasku statusu Safari po wyjściu z projektu.
- Obejrzyj pełny cykl demonstracji wraz z przerwą i powrotem do początku. Wyjdź poza widok i wróć. Przy ograniczonym ruchu powinien zostać czytelny plakat i komplet kroków. Nie może być widocznych kontrolek odtwarzania ani zbędnych podpisów.
- Przejdź także przez edycję, zapis, wszystkie opcje ustawień i różnice uprawnień, jeśli występują. Sprawdź zgodność z kodem. Dla API obejrzyj panel po zalogowaniu. Dla strony sprawdź pętlę, link i krótki tytuł w spisie i nagłówku.
- W sklepie sprawdź wyśrodkowanie strzałek względem całych kroków i kolejność podświetleń na każdej szerokości. Sprzęt sprawdź myszą, dotykiem, klawiaturą i po zmianie szerokości.
- Na stronie głównej, w Muzeum, Kontakcie i w sekcji sprzętu przeciągnij widżet do krawędzi widocznej strony, także poza obszar początkowej grupy. Sprawdź dostęp do nawigacji, podglądy oraz powrót z projektu do miejsca, z którego został otwarty.
- Upuść kolejno widżety „O mnie” i „Kontakt” na środku przycisku „Zobacz wszystkie projekty”. Sprawdź na telefonie i komputerze, czy przycisk pozostaje widoczny i otwiera `#projects`.
- Przy 320 × 480, 390 × 590 i 600 × 800 px sprawdź odstęp między narożnikami środkowej ikony a parapetami, także po najechaniu i przytrzymaniu ikony w miejscu.
- Sprawdź podpisy podglądów w Muzeum przy 568 × 320 px. W Dogklejki przesuń sprzęt do prawej krawędzi, przewiń do początku projektu i zmniejsz szerokość okna z 1440 do 700 px. Po powrocie do sekcji sprzęt ma być widoczny bez poziomego przewijania.

## Z czystej kopii

Po lokalnym commicie otwórz `journey-mockup/index.html` z nowej, czystej kopii tego commita przez `file://`, bez działającego serwera deweloperskiego. Sprawdź ponownie wejścia do wszystkich projektów, zmienione scenariusze i oba języki. Zweryfikuj konsolę, brakujące pliki oraz odtwarzanie filmów. Po scaleniu sprawdź wynikową gałąź i jej stan Git.
