const amedarePolish = {};
function amedareText(english, polish) {
  amedarePolish[english] = polish;
  return english;
}

function amedareScreen(name) {
  const path = `projects/amedare/${name}`;
  return amedareText(`${path}-en.webp`, `${path}-pl.webp`);
}

// Each step pairs an iOS screenshot with the gesture that leads to the next screen.
function amedareSequence(label, ...steps) {
  const frames = steps.map(([name]) => amedareScreen(name));
  const taps = steps.map(([, tap = null]) => tap);
  const durations = steps.map(([, , ms = 1300]) => ms);
  return { src: frames[0], frames, taps, durations, label };
}

const amedareProject = {
  slug: 'amedare',
  title: 'Amedare',
  category: 'Mobile app',
  status: amedareText('Submitted for App Store distribution', 'Przekazana do dystrybucji w App Store'),
  summary: amedareText(
    'A personal notebook for tracking habits, sleep and mood, with colourful notes, weekly stats and space to reflect at the end of each month.',
    'Osobisty zeszyt do śledzenia nawyków, snu i nastroju. Na kartkach w kratkę jest miejsce na kolorowe notatki, statystyki tygodnia i refleksje na koniec miesiąca.',
  ),
  background: { light: '#f6f2e7', dark: '#201e27' },
  logo: 'projects/amedare/logo.png',
  media: {
    src: amedareScreen('month'),
    width: 880,
    height: 1914,
    sides: [amedareScreen('note-preview'), amedareScreen('reflection')],
    alt: amedareText(
      'Amedare on iPhone. A colour-coded note, the weekly habit grid with completion rates and a monthly reflection.',
      'Amedare na iPhonie. Kolorowa notatka, tygodniowa tabela nawyków z wynikami i refleksja na koniec miesiąca.',
    ),
  },
  links: [{ href: 'https://amedare.app/', label: 'Visit the site' }],
  facts: [
    ['Role', 'Founder and sole developer'],
    ['Period', 'Early December 2026 – present'],
    ['Platform', 'iOS'],
    ['Status', 'Submitted for App Store distribution'],
  ],
  technologies: [
    { name: 'React Native', icon: 'projects/amedare/react.png' },
    { name: 'Expo', icon: 'projects/amedare/expo.png' },
    { name: 'TypeScript', icon: 'projects/amedare/typescript.png' },
    { name: 'SQLite', icon: 'projects/amedare/sqlite.png' },
  ],
  problem: amedareText(
    'A cross next to “Walk” looks the same whether you slept four hours or eight. By the end of the month, it’s easy to forget why you stayed home that day.',
    'Krzyżyk przy spacerze wygląda tak samo po czterech i po ośmiu godzinach snu. Pod koniec miesiąca trudno już sobie przypomnieć, dlaczego akurat tego dnia spacer się nie udał.',
  ),
  solution: amedareText(
    'I put the habit grid and the sleep and mood charts on one page. You can leave a note right on the cross, then revisit it alongside that day’s sleep and mood when you reflect on the month.',
    'Na jednej stronie umieściłem tabelę nawyków i wykresy snu oraz nastroju. W kratce z krzyżykiem można zostawić notatkę. Pod koniec miesiąca łatwo do niej wrócić i sprawdzić, jak się wtedy spało i jaki był nastrój.',
  ),
  contribution: [
    amedareText(
      'I founded Amedare and designed the notebook around familiar details from paper journals. Illustrated tabs separate the pages and a folded corner marks a note.',
      'Założyłem Amedare i zaprojektowałem aplikację na wzór papierowego zeszytu. Ilustrowane przekładki oddzielają strony, a zagięty róg kratki wskazuje notatkę.',
    ),
    amedareText(
      'I built the app and its website, integrated subscriptions and set up the iOS release process myself.',
      'Sam stworzyłem aplikację i jej stronę, wdrożyłem subskrypcje i przygotowałem proces wydawania kolejnych wersji na iOS.',
    ),
  ],
  chapters: [
    {
      id: 'features',
      title: amedareText('Features', 'Funkcje'),
      paragraphs: [amedareText(
        'The iOS demos use sample entries and simulated gestures. A dot marks a tap and a filling ring marks a long press. In the daily entry demo, an outline highlights where to tap next.',
        'W demonstracjach na iOS używam przykładowych wpisów i symuluję gesty. Kropka oznacza stuknięcie, a wypełniający się pierścień pokazuje przytrzymanie. W nagraniu panelu dnia ramka wskazuje, gdzie stuknąć.',
      )],
      features: [
        {
          title: amedareText('Introduction and plan selection', 'Wprowadzenie i wybór planu'),
          paragraphs: [amedareText(
            'Three illustrations follow someone who puts their phone down after dinner and makes time for a walk. You can skip the story and go straight to the plans.',
            'Historia w trzech obrazkach zaczyna się od wieczoru z telefonem w ręku, a kończy spacerem. Historię można pominąć i od razu przejść do wyboru planu.',
          )],
          phones: [amedareSequence(
            amedareText('From the first illustration to choosing a plan', 'Od pierwszej ilustracji do wyboru planu'),
            ['intro', [50, 92], 2400],
            ['onboarding', [50, 92], 2400],
            ['walk', [50, 92], 2400],
            ['annual', [27, 34]],
            ['monthly', [73, 34]],
            ['annual', null, 1550],
          )],
          guide: {
            src: amedareScreen('annual'),
            label: amedareText('Plan selection', 'Wybór planu'),
            points: [
              { x: 27, y: 11, text: amedareText('Go back to the introduction.', 'Wróć do wprowadzenia.') },
              { x: 87, y: 33, text: amedareText('Choose monthly or annual billing.', 'Wybierz płatność co miesiąc lub co rok.') },
              { x: 84, y: 64.5, at: 60, text: amedareText('Start the trial after confirming in the App Store.', 'Potwierdź w App Store, żeby rozpocząć okres próbny.') },
              { x: 33, y: 71, at: 65, text: amedareText('Restore a previous purchase.', 'Przywróć wcześniejszy zakup.') },
              { x: 21, y: 77.5, at: 85, text: amedareText('Review the terms of use.', 'Zapoznaj się z regulaminem.') },
              { x: 79, y: 77.5, at: 85, text: amedareText('Read the privacy policy.', 'Przeczytaj politykę prywatności.') },
            ],
          },
        },
        {
          title: amedareText('Notebook', 'Zeszyt'),
          paragraphs: [amedareText(
            'Tap a date to highlight it in yellow and find it on both monthly charts. Hold the date to mark or clear the whole column. Clearing the marks keeps your notes, sleep and mood intact.',
            'Stuknij datę, żeby zaznaczyć ją na żółto i odnaleźć na obu wykresach miesiąca. Przytrzymaj datę, żeby uzupełnić lub wyczyścić całą kolumnę. Po wyczyszczeniu znaków zostają notatki, sen i nastrój.',
          )],
          phones: [amedareSequence(
            amedareText('Selecting a date, changing one habit and marking the whole day as done', 'Wybór dnia, zmiana jednego wpisu i oznaczenie wszystkich nawyków jako wykonanych'),
            ['wednesday', [74, 27], 1650],
            ['friday', [90, 27], 1450],
            ['month', [90, 47]],
            ['grid-yes', [90, 47], 1050],
            ['grid-no', [90, 47], 1050],
            ['month', [90, 27, 'hold'], 1950],
            ['column', [61, 38], 2050],
            ['column-done', null, 2200],
          )],
          guide: {
            src: amedareScreen('day-saved'),
            label: amedareText('Weekly habit grid and monthly charts for the selected date', 'Tabela nawyków i wykresy miesiąca z zaznaczoną datą'),
            points: [
              { x: 12, y: 11, at: 7, text: amedareText('Use the arrows to change months.', 'Zmień miesiąc strzałkami.') },
              { x: 32, y: 17, at: 19.5, vertical: true, text: amedareText('Check your streak.', 'Sprawdź swoją serię.') },
              { x: 89, y: 17, at: 5, text: amedareText('Go to the next week.', 'Przejdź do następnego tygodnia.') },
              { x: 9, y: 22, at: 31, text: amedareText('Add a habit to the grid.', 'Dodaj nawyk do tabeli.') },
              { x: 94, y: 22, at: 18.5, text: amedareText('Open the daily entry panel.', 'Otwórz panel dnia.') },
              { x: 90, y: 27, at: 28, text: amedareText('Hold a date for column options.', 'Przytrzymaj datę, by otworzyć menu kolumny.') },
              { x: 9, y: 35, at: 46, text: amedareText('Tap a habit name to rename or delete it.', 'Stuknij nazwę, by ją zmienić lub usunąć nawyk.') },
              { x: 90, y: 35, at: 40, text: amedareText('Hold a cell to add a note.', 'Przytrzymaj kratkę, by dodać notatkę.') },
              { x: 90, y: 47, at: 53, text: amedareText('Tap to cycle through yes, no and blank.', 'Stukaj, by wybrać „tak”, „nie” lub wyczyścić kratkę.') },
              { x: 94, y: 63, at: 71, text: amedareText('Check how long you slept that night.', 'Sprawdź, ile trwał sen tej nocy.') },
              { x: 8, y: 77.5, at: 71, text: amedareText('Read the mood you logged that day.', 'Sprawdź nastrój z wybranego dnia.') },
              { x: 50, y: 93, at: 89, side: 'left', vertical: true, text: amedareText('Open your monthly reflection.', 'Przejdź do refleksji na koniec miesiąca.') },
              { x: 82, y: 93, at: 91, text: amedareText('Open settings.', 'Otwórz ustawienia.') },
            ],
          },
        },
        {
          title: amedareText('Margin notes', 'Notatki na marginesie'),
          paragraphs: [amedareText(
            'A check mark tells you that you went for a walk. A note can remind you which route you want to take again. Hold a cell to write up to 150 characters and pick a paper colour. A folded corner marks the note in the grid.',
            'Zaznaczona kratka mówi, że spacer się odbył. Notatka przypomina, którą trasą warto pójść jeszcze raz. Przytrzymaj kratkę, wpisz do 150 znaków i wybierz kolor kartki. Zagięty róg wskazuje, gdzie jest notatka.',
          )],
          phones: [amedareSequence(
            amedareText('Writing a note about a walk, choosing a colour and reopening the saved note', 'Zapisanie notatki o spacerze, wybór koloru i ponowne otwarcie kartki'),
            ['note-start', [90, 35, 'hold'], 2050],
            ['note-empty', [36, 51]],
            ['note-typed', [50, 63], 1950],
            ['note-color', [72, 70], 1550],
            ['month', [90, 35, 'hold'], 2250],
            ['note-preview', null, 2850],
          )],
          guide: {
            src: amedareScreen('note-edit'),
            label: amedareText('Editing a saved note for the walk on 22 November', 'Edycja zapisanej notatki o spacerze z 22 listopada'),
            points: [
              { x: 84, y: 33, at: 23, text: amedareText('Close the note.', 'Zamknij notatkę.') },
              { x: 12, y: 39, at: 32, text: amedareText('Check the habit, date and time of the entry.', 'Sprawdź nawyk, datę i godzinę wpisu.') },
              { x: 86, y: 54, at: 49, text: amedareText('Tap the text field to edit your note.', 'Stuknij w pole tekstowe, żeby edytować notatkę.') },
              { x: 20, y: 64, at: 58, text: amedareText('Choose one of five paper colours.', 'Wybierz jeden z pięciu kolorów kartki.') },
              { x: 13, y: 72, at: 81, text: amedareText('Delete just the note.', 'Usuń samą notatkę.') },
              { x: 87, y: 72, at: 76, text: amedareText('Save a change to the text or colour.', 'Zapisz zmianę tekstu lub koloru.') },
            ],
          },
        },
        {
          title: amedareText('Daily entry panel', 'Panel dnia'),
          paragraphs: [amedareText(
            'Select a date, then tap “Edit” above the grid. The panel slides up so you can log sleep and mood. Tap “Show habits” or drag the handle up to see the full list. You can save a partial entry and finish it later.',
            'Wybierz datę i stuknij „Edytuj” nad tabelą. Z dołu wysunie się panel, w którym możesz zapisać sen i nastrój. Stuknij „Pokaż nawyki” lub przeciągnij uchwyt w górę, żeby rozwinąć listę. Wpis możesz zapisać i dokończyć później.',
          )],
          phones: [{
            src: amedareScreen('day-base'),
            video: amedareText('projects/amedare/day-panel-en.mp4', 'projects/amedare/day-panel-pl.mp4'),
            label: amedareText(
              'Selecting 22 November, tapping “Edit”, expanding the habit list and saving the entry',
              'Wybór 22 listopada, stuknięcie „Edytuj”, rozwinięcie listy nawyków i zapis wpisu',
            ),
          }],
          guide: {
            src: amedareScreen('mark-2'),
            label: amedareText('Expanded daily entry panel with all five habits filled in', 'Rozwinięty panel dnia z pięcioma uzupełnionymi nawykami'),
            points: [
              { x: 50, y: 10.4, at: 6, side: 'left', vertical: true, text: amedareText('Tap or drag the handle to resize the panel.', 'Stuknij lub przeciągnij uchwyt, żeby zmienić wysokość panelu.') },
              { x: 9, y: 15, at: 20, text: amedareText('Save the entry and return to the grid.', 'Zapisz wpis i wróć do tabeli.') },
              { x: 89, y: 15, at: 12, text: amedareText('Tap × to close. The app asks before discarding changes.', 'Stuknij ×, żeby zamknąć panel. Aplikacja zapyta, co zrobić ze zmianami.') },
              { x: 73, y: 27, at: 30, text: amedareText('Adjust sleep in half-hour steps.', 'Dodaj lub odejmij pół godziny snu.') },
              { x: 38, y: 32.5, at: 35, text: amedareText('Clear the sleep entry.', 'Wyczyść zapis snu.') },
              { x: 13, y: 43, at: 51, text: amedareText('Pick a mood or tap it again to clear it.', 'Wybierz nastrój. Stuknij ponownie, żeby go usunąć.') },
              { x: 91, y: 52.5, text: amedareText('Collapse the habit list.', 'Zwiń listę nawyków.') },
              { x: 89, y: 74.5, at: 78, text: amedareText('Mark a habit yes or no. Tap again to clear it.', 'Zaznacz „tak” lub „nie”. Stuknij ponownie, żeby usunąć zaznaczenie.') },
            ],
          },
        },
        {
          title: amedareText('Streaks and progress', 'Regularność i postępy'),
          paragraphs: [amedareText(
            'The flame counts consecutive days with an entry. Logging sleep, choosing a mood or marking a single habit, even as “no”, counts for today. If you filled in the day in advance, tap the flame to confirm it.',
            'Płomyk pokazuje liczbę kolejnych dni z wpisem. Wystarczy zapisać sen, wybrać nastrój lub oznaczyć choć jeden nawyk, nawet jako „nie”. Jeśli wpis powstał z wyprzedzeniem, można go dziś potwierdzić po stuknięciu w płomyk.',
          )],
          phones: [amedareSequence(
            amedareText('Confirming today’s entry and extending a six-day streak to seven days', 'Potwierdzenie dzisiejszego wpisu i wydłużenie serii z sześciu do siedmiu dni'),
            ['streak-before', [32, 17], 1700],
            ['streak-confirm', [50, 63], 2650],
            ['month', [32, 17], 1950],
            ['streak', [88, 39], 2400],
            ['month', null, 1650],
          )],
          guide: {
            src: amedareScreen('month'),
            label: amedareText('Seven consecutive days with entries, daily completion rates and the weekly average', 'Siedem dni z wpisami, dzienne wyniki i średnia tygodnia'),
            points: [
              { x: 32, y: 17, at: 20, vertical: true, text: amedareText('Tap the flame to check your streak.', 'Stuknij w płomyk, żeby sprawdzić serię.') },
              { x: 90, y: 27, text: amedareText('Today’s date is underlined until the entry counts towards your streak. Then it’s circled.', 'Dzisiejsza data jest podkreślona. Gdy wpis zaliczy się do serii, podkreślenie zastępuje kółko.') },
              { x: 8, y: 51, at: 49, text: amedareText('The weekly average skips future days and days without active habits.', 'Średnia tygodnia pomija przyszłe dni i dni bez aktywnych nawyków.') },
              { x: 90, y: 51, at: 56, text: amedareText('Completing three out of five habits gives 60% for Sunday.', 'W niedzielę udało się wykonać trzy z pięciu nawyków, czyli 60%.') },
            ],
          },
        },
        {
          title: amedareText('Monthly reflection', 'Refleksja na koniec miesiąca'),
          paragraphs: [amedareText(
            'Three prompts ask what went well, what you learned and what to focus on next. You can rewrite a question for that month or remove it from the page.',
            'Trzy pytania pomagają nazwać sukces, wyciągnąć wnioski i wybrać cel na kolejny miesiąc. W każdym miesiącu można zmienić lub usunąć dowolne pytanie.',
          )],
          phones: [amedareSequence(
            amedareText('Writing a November reflection', 'Podsumowanie listopada'),
            ['reflection-empty', [28, 34]],
            ['reflection-win', [28, 51], 1700],
            ['reflection-lesson', [28, 68], 1700],
            ['reflection-filled', [50, 84], 1700],
            ['reflection', null, 1750],
          )],
          guide: {
            src: amedareScreen('reflection-filled'),
            label: amedareText('Editable reflection prompts', 'Pytania do refleksji, które można zmienić'),
            points: [
              { x: 11, y: 17, text: amedareText('Revisit a previous month.', 'Wróć do poprzedniego miesiąca.') },
              { x: 11, y: 27, at: 33, text: amedareText('Tap a highlighted title to change the question.', 'Stuknij w wyróżniony tytuł, żeby zmienić pytanie.') },
              { x: 84, y: 43.5, text: amedareText('Remove this question and its answer.', 'Usuń pytanie wraz z odpowiedzią.') },
              { x: 11, y: 50.5, at: 57, text: amedareText('Tap below a question to write your answer.', 'Stuknij pod pytaniem, żeby wpisać odpowiedź.') },
              { x: 19, y: 84, darkTarget: true, text: amedareText('Save this month’s reflection.', 'Zapisz refleksję z tego miesiąca.') },
            ],
          },
        },
        {
          title: amedareText('Settings', 'Ustawienia'),
          paragraphs: [amedareText(
            'The notebook can follow the iPhone’s appearance or stay in light or dark mode. The same menu gives access to subscription details, privacy information and support.',
            'Zeszyt może dopasować wygląd do ustawień iPhone’a albo pozostać w trybie jasnym lub ciemnym. W tym samym menu są szczegóły subskrypcji, informacje o prywatności i kontakt.',
          )],
          phones: [amedareSequence(
            amedareText('Exploring every settings option', 'Przegląd wszystkich opcji ustawień'),
            ['settings', [25, 18]],
            ['appearance', [20, 28]],
            ['light', [50, 28]],
            ['dark', [80, 28]],
            ['appearance', [50, 11]],
            ['settings', [39, 25]],
            ['subscription', [50, 11], 1950],
            ['settings', [27, 32]],
            ['about', [50, 11], 1850],
            ['settings', [34, 39]],
            ['privacy', [50, 11], 2150],
            ['settings', [28, 46]],
            ['terms', [50, 11], 2150],
            ['settings', [24, 52.5]],
            ['contact', [50, 11], 1850],
          )],
          guide: {
            src: amedareScreen('settings'),
            label: amedareText('Settings menu', 'Menu ustawień'),
            points: [
              { x: 9, y: 18, at: 15, text: amedareText('Change the appearance.', 'Zmień wygląd zeszytu.') },
              { x: 92, y: 25, at: 23, text: amedareText('Check your subscription status.', 'Sprawdź stan subskrypcji.') },
              { x: 9, y: 32, at: 35, text: amedareText('Check the app version and where entries are stored.', 'Sprawdź wersję aplikacji i miejsce zapisu wpisów.') },
              { x: 92, y: 39, at: 42, text: amedareText('Read the privacy policy.', 'Przeczytaj politykę prywatności.') },
              { x: 9, y: 46, at: 54, text: amedareText('Review the terms of use.', 'Zapoznaj się z regulaminem.') },
              { x: 92, y: 52.5, at: 60, text: amedareText('Contact support by email.', 'Napisz do pomocy technicznej.') },
            ],
          },
        },
      ],
    },
    {
      id: 'subscriptions',
      title: amedareText('Monetization', 'Monetyzacja'),
      paragraphs: [
        amedareText(
          'Both monthly and annual plans unlock the full notebook. If you qualify for a 14-day free trial, you’ll see the estimated date of the first charge alongside the price. The plans renew automatically. These demo screens use sample prices and simulate subscription access.',
          'Plan miesięczny i roczny dają pełny dostęp do zeszytu. Jeśli przysługuje Ci 14 dni bez opłat, obok ceny zobaczysz przewidywaną datę pierwszej płatności. Oba plany odnawiają się automatycznie. W demonstracji używam przykładowych cen i symuluję stan subskrypcji.',
        ),
        amedareText(
          'After the subscription expires, you can still read your entries. If you try to edit one, the illustrated “Renew access” screen lets you choose a plan, restore a purchase or return to your notebook.',
          'Po wygaśnięciu subskrypcji nadal możesz czytać zapisane strony. Próba edycji otwiera ekran „Odnów dostęp”. Pod ilustracją możesz wybrać plan, przywrócić zakup lub wrócić do zeszytu.',
        ),
      ],
      phones: [
        { src: amedareScreen('monthly'), label: amedareText('Monthly plan', 'Plan miesięczny') },
        { src: amedareScreen('annual'), label: amedareText('Annual plan', 'Plan roczny') },
        amedareSequence(
          amedareText('Returning to a read-only notebook and trying to edit a habit', 'Powrót do zeszytu tylko do odczytu i próba zmiany wpisu'),
          ['renew', [50, 84.5], 3900],
          ['expired', [90, 51], 2400],
        ),
      ],
    },
    {
      id: 'storage',
      title: amedareText('Local data storage', 'Lokalny zapis danych'),
      paragraphs: [amedareText(
        'Amedare works without an account. Habits, notes, sleep, mood and reflections stay in a SQLite database on the iPhone. Amedare calculates your current and longest streaks in that same database. The App Store handles payments. RevenueCat provides the plans and checks access without receiving your entries.',
        'Amedare działa bez konta. Nawyki, notatki, sen, nastrój i refleksje zapisują się w bazie SQLite na iPhonie. W tej samej bazie aplikacja oblicza długość bieżącej i najdłuższej serii dni z wpisem. Płatności obsługuje App Store. RevenueCat udostępnia plany i sprawdza dostęp do edycji. Nie otrzymuje treści wpisów.',
      )],
    },
    {
      id: 'website',
      title: amedareText('Website', 'Strona internetowa'),
      paragraphs: [amedareText(
        'I carried the squared paper and pencil illustrations over to the website. Visitors can preview the notebook, check store availability and find help in English or Polish.',
        'Na stronie zachowałem papier w kratkę i ołówkowe ilustracje z aplikacji. W obu wersjach językowych można obejrzeć zeszyt, sprawdzić dostępność aplikacji w sklepach i znaleźć pomoc.',
      )],
      media: [{
        src: amedareScreen('cover'),
        video: amedareText('projects/amedare/tour-en.mp4', 'projects/amedare/tour-pl.mp4'),
        width: 1280,
        height: 720,
        alt: amedareText(
          'Switching theme and language on amedare.app, then browsing privacy, terms and support.',
          'Zmiana motywu i języka na amedare.app oraz przegląd polityki prywatności, regulaminu i pomocy.',
        ),
      }],
      sources: [{ href: 'https://amedare.app/', label: amedareText('Visit amedare.app', 'Odwiedź amedare.app') }],
    },
  ],
};

Object.assign(amedarePolish, {
  'Founder and sole developer': 'Założyciel i jedyny programista',
  'Early December 2026 – present': 'Początek grudnia 2026 – obecnie',
});
