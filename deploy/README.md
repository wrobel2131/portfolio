# Publikacja portfolio

GitHub Actions buduje stronę z katalogu `journey-mockup/` w oznaczonym commicie. Publikuje wyłącznie wynik w `deploy/dist/`. Usługa Cloudflare Workers Static Assets obsługuje jedną domenę produkcyjną. Adresy workers.dev i podglądy wersji są wyłączone. Push gałęzi, pull request, przesunięcie lub usunięcie tagu nie publikują strony.

## Przed pierwszym wydaniem

1. Potwierdź dostęp do domeny `dwrobel.dev` wskazanej w [wrangler.jsonc](wrangler.jsonc) i aktywną strefę DNS na swoim koncie Cloudflare. Przy zmianie domeny popraw pole `routes[0].pattern` przed oznaczeniem wersji. Sprawdź, czy pod adresem nie działa już inna usługa.
2. W ustawieniach repozytorium GitHub, w Secrets and variables → Actions, dodaj dwa sekrety repozytorium. `CLOUDFLARE_ACCOUNT_ID` to identyfikator konta ze strefą domeny. `CLOUDFLARE_API_TOKEN` utwórz z szablonu `Edit Cloudflare Workers` w sekcji Account API Tokens. Ogranicz go do właściwego konta i strefy. Zobacz [instrukcję Cloudflare dla GitHub Actions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) i [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
3. Umieść workflow i stronę na GitHubie. Warto ograniczyć możliwość tworzenia tagów `website-v*` do osób wydających wersję. Nie włączaj równolegle automatycznych wdrożeń gałęzi z panelu Cloudflare.

## Kontrola lokalna

W katalogu `deploy/` użyj Node.js 26 i wykonaj `npm ci --ignore-scripts`, a następnie `npm run check`. Kontrola sprawdza skrypty i arkusze oraz uruchamia `wrangler deploy --dry-run` bez publikacji. Nie potwierdza uprawnień API ani DNS.

Uruchom `npm run preview`, aby obejrzeć lokalnie pliki przygotowane do publikacji. Po zmianach w źródłach uruchom ponownie `npm run build`. Skrypt łączy i minimalizuje style i skrypty w kolejności z HTML. Osadza style w dokumencie, a dla skryptu generuje nazwę zależną od treści i długi czas przechowywania w pamięci podręcznej. Plik źródłowy `journey-mockup/index.html` nadal można otworzyć bez serwera.

Do `dist/` trafiają używane grafiki strony i pełne katalogi multimediów projektów z Muzeum. Ścieżki do grafik poza katalogiem `projects/` zapisuj w całości w HTML, CSS lub JS, także dla kolejnych klatek animacji. W układzie pionowym Muzeum mieści do dziewięciu projektów. Przed dodaniem dziesiątego rozszerz układ i jego kontrolę w `check.mjs`.

## Wydanie produkcyjne

Po synchronizacji gałęzi main z GitHubem wybierz sprawdzony commit. Przykład pierwszego wydania z katalogu repozytorium poniżej. Wysłanie tagu uruchamia publikację.

```sh
git switch main
git tag -a website-v1.0.0 -m "Portfolio 1.0.0"
git push origin refs/tags/website-v1.0.0
```

Sprawdź przebieg w Actions → Deploy portfolio website oraz stronę i projekty po HTTPS. Przy błędzie konfiguracji konta popraw sekrety i ponów nieudany przebieg. Przy zmianie kodu użyj nowego numeru wersji. Aby przywrócić starszy stan, oznacz sprawdzony commit zawierający workflow i właściwą domenę nowym tagiem.
