const amedarePolish = {};
function amedareText(english, polish) {
  amedarePolish[english] = polish;
  return english;
}

function amedareScreen(name) {
  const path = `projects/amedare/${name}`;
  return amedareText(`${path}-en.webp`, `${path}-pl.webp`);
}

// Each step pairs the visible screen with the tap that leads to the next screen.
function amedareSequence(label, ...steps) {
  const frames = steps.map(([name]) => amedareScreen(name));
  const taps = steps.map(([, tap = null]) => tap);
  const durations = steps.map(([, , ms = 1300]) => ms);
  return { src: frames[0], frames, taps, durations, label };
}

const amedareProject = {
  slug: 'amedare',
  title: 'Amedare',
  category: amedareText('Digital journal', 'Cyfrowy zeszyt'),
  status: amedareText('Submitted for App Store distribution', 'Przekazana do dystrybucji w App Store'),
  summary: amedareText(
    'A digital notebook for tracking habits, sleep and mood, and reflecting at the end of the month.',
    'Cyfrowy zeszyt na nawyki, sen, nastrój i refleksje na koniec miesiąca.',
  ),
  background: { light: '#f6f2e7', dark: '#201e27' },
  logo: 'projects/amedare/logo.png',
  media: {
    src: amedareScreen('month'),
    width: 880,
    height: 1912,
    sides: [amedareScreen('onboarding'), amedareScreen('reflection')],
    alt: amedareText(
      'Amedare on iPhone, from the illustrated introduction to the notebook and monthly reflection',
      'Amedare na iPhonie. Ilustrowane wprowadzenie, zeszyt i refleksja na koniec miesiąca',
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
    'A missed walk looks the same on a habit tracker whether you slept four hours or eight. By the end of the month, it can be hard to remember what was going on that day.',
    'Krzyżyk przy spacerze wygląda w tabeli nawyków tak samo po czterech i po ośmiu godzinach snu. Pod koniec miesiąca trudno już sobie przypomnieć, jak minął tamten dzień.',
  ),
  solution: amedareText(
    'I put the habit grid and the sleep and mood charts on one page. Pick a date to see all three together, then use the monthly reflection to write down what stood out.',
    'Na jednej stronie umieściłem tabelę nawyków i wykresy snu oraz nastroju. Wystarczy wybrać dzień, żeby zobaczyć te informacje razem. W podsumowaniu miesiąca można zapisać, co zwróciło uwagę.',
  ),
  contribution: [
    amedareText(
      'I founded Amedare and defined its journal format, feature set and visual identity.',
      'Założyłem Amedare i opracowałem format zeszytu, zakres funkcji i identyfikację wizualną.',
    ),
    amedareText(
      'I designed and built the app, the landing site and the release process as a solo project.',
      'Sam zaprojektowałem i zbudowałem aplikację, stronę i proces wydawania.',
    ),
  ],
  chapters: [
    {
      id: 'features',
      title: amedareText('Features', 'Funkcje'),
      features: [
        {
          title: amedareText('Introduction and plan selection', 'Wprowadzenie i wybór planu'),
          paragraphs: [amedareText(
            'Three illustrations follow someone who puts their phone down after dinner and makes time for a walk. You can skip the story and go straight to the plans.',
            'Historia w trzech obrazkach zaczyna się od wieczoru z telefonem w ręku, a kończy spacerem. Historię można pominąć i od razu przejść do wyboru planu.',
          )],
          phones: [amedareSequence(
            amedareText('From the first illustration to choosing a plan', 'Od pierwszej ilustracji do wyboru planu'),
            ['intro', [50, 93], 1850],
            ['onboarding', [50, 93], 1850],
            ['walk', [50, 93], 1850],
            ['annual', [27, 31]],
            ['monthly', [73, 31]],
            ['annual', null, 1550],
          )],
          guide: {
            src: amedareScreen('annual'),
            label: amedareText('Plan selection', 'Wybór planu'),
            points: [
              { x: 87, y: 33, text: amedareText('Choose monthly or annual billing.', 'Wybierz płatność co miesiąc lub co rok.') },
              { x: 78, y: 59, text: amedareText('Start the trial after confirming in the App Store.', 'Potwierdź w App Store, żeby rozpocząć okres próbny.') },
              { x: 35, y: 65, text: amedareText('Restore a previous purchase.', 'Przywróć wcześniejszy zakup.') },
            ],
          },
        },
        {
          title: amedareText('Notebook', 'Zeszyt'),
          paragraphs: [amedareText(
            'The grid shows a week at a time. Selecting a different day moves the highlight on both monthly charts, so you can compare a habit with that night’s sleep and that day’s mood.',
            'Tabela pokazuje tydzień. Po wybraniu innego dnia przesuwa się zaznaczenie na obu wykresach miesięcznych. Można na przykład sprawdzić, jak się spało i jaki był nastrój w dniu dłuższego spaceru.',
          )],
          phones: [amedareSequence(
            amedareText('Comparing three days in November', 'Porównanie trzech dni listopada'),
            ['wednesday', [75, 22]],
            ['friday', [91, 22]],
            ['month', [91, 41]],
            ['grid-yes', [91, 41]],
            ['grid-no', [91, 41]],
            ['month', [77, 46]],
            ['daily', [15, 93]],
            ['month', [59, 22]],
          )],
          guide: {
            src: amedareScreen('month'),
            label: amedareText('Weekly grid and monthly charts', 'Tabela tygodnia i wykresy miesiąca'),
            points: [
              { x: 11, y: 11, text: amedareText('Use the arrows beside November 2026 to change months.', 'Strzałki obok listopada 2026 zmieniają miesiąc.') },
              { x: 90, y: 17, text: amedareText('Move to the next week.', 'Przejdź do następnego tygodnia.') },
              { x: 42, y: 28.2, text: amedareText('Tap a cell to cycle through yes, no and blank.', 'Kolejne stuknięcia zmieniają wpis z „tak” na „nie”, a potem czyszczą kratkę.') },
              { x: 93, y: 46, text: amedareText('Open the selected day’s entry.', 'Otwórz wpis z wybranego dnia.') },
              { x: 25, y: 63, text: amedareText('Compare hours of sleep across the month.', 'Porównaj długość snu w kolejnych dniach miesiąca.') },
              { x: 75, y: 78, text: amedareText('See how your mood changed from day to day.', 'Zobacz, jak zmieniał się nastrój z dnia na dzień.') },
            ],
          },
        },
        {
          title: amedareText('Adding a daily entry', 'Dodawanie wpisu dnia'),
          paragraphs: [amedareText(
            'You can record just one detail and fill in the rest later. Leaving sleep or mood blank keeps a missing observation separate from a low score.',
            'Można zapisać tylko jedną rzecz, a resztę uzupełnić później. Puste pole snu lub nastroju oznacza brak wpisu, więc nie zaniża wyniku na wykresie.',
          )],
          phones: [amedareSequence(
            amedareText('Recording habits, sleep and mood', 'Zapisywanie nawyków, snu i nastroju'),
            ['yesterday', [90, 11]],
            ['day-base', [84, 20]],
            ['add', [50, 27]],
            ['day-base', [78, 28], 900],
            ['mark-1', [89, 33], 900],
            ['mark-2', [78, 39], 900],
            ['mark-3', [78, 44], 900],
            ['mark-4', [65, 65]],
            ['day-sleep', [68, 81]],
            ['daily', [50, 88]],
            ['month', null, 1700],
          )],
          guide: {
            src: amedareScreen('daily'),
            label: amedareText('Daily entry', 'Wpis dnia'),
            points: [
              { x: 11, y: 11, text: amedareText('Move back or forward one day.', 'Przejdź do poprzedniego lub następnego dnia.') },
              { x: 90, y: 20, text: amedareText('Add a habit to the list.', 'Dodaj nawyk do listy.') },
              { x: 89, y: 33, at: 40, text: amedareText('Mark each habit yes or no.', 'Zaznacz „tak” lub „nie” przy każdym nawyku.') },
              { x: 27, y: 65, text: amedareText('Adjust sleep in half-hour steps.', 'Zmień czas snu o pół godziny.') },
              { x: 69, y: 81, text: amedareText('Pick one of five moods.', 'Wybierz jeden z pięciu nastrojów.') },
              { x: 24, y: 88, darkTarget: true, text: amedareText('Save and return to the notebook.', 'Zapisz wpis i wróć do zeszytu.') },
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
            ['reflection-empty', [28, 33]],
            ['reflection-win', [28, 49], 1700],
            ['reflection-lesson', [28, 66], 1700],
            ['reflection-filled', [50, 81], 1700],
            ['reflection', null, 1750],
          )],
          guide: {
            src: amedareScreen('reflection-filled'),
            label: amedareText('Editable reflection prompts', 'Pytania do refleksji, które można zmienić'),
            points: [
              { x: 10, y: 18, text: amedareText('Revisit a previous month.', 'Wróć do poprzedniego miesiąca.') },
              { x: 11, y: 26, text: amedareText('Tap a highlighted title to change the question.', 'Stuknij w wyróżniony tytuł, żeby zmienić pytanie.') },
              { x: 85, y: 42, text: amedareText('Remove this question and its answer.', 'Usuń pytanie wraz z odpowiedzią.') },
              { x: 25, y: 81, darkTarget: true, text: amedareText('Save this month’s reflection.', 'Zapisz refleksję z tego miesiąca.') },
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
            ['settings', [30, 16]],
            ['appearance', [20, 26]],
            ['light', [50, 26]],
            ['dark', [80, 26]],
            ['appearance', [50, 11]],
            ['settings', [41, 21]],
            ['subscription', [50, 11], 1950],
            ['settings', [30, 27]],
            ['about', [50, 11], 1850],
            ['settings', [34, 32]],
            ['privacy', [50, 11], 2150],
            ['settings', [31, 37]],
            ['terms', [50, 11], 2150],
            ['settings', [30, 42]],
            ['contact', [50, 11], 1850],
          )],
          guide: {
            src: amedareScreen('settings'),
            label: amedareText('Settings menu', 'Menu ustawień'),
            points: [
              { x: 9, y: 16, at: 13, text: amedareText('Change the appearance.', 'Zmień wygląd zeszytu.') },
              { x: 92, y: 21.5, at: 19, text: amedareText('Check your subscription status.', 'Sprawdź stan subskrypcji.') },
              { x: 9, y: 26.8, at: 33, text: amedareText('Check the app version and where entries are stored.', 'Sprawdź wersję aplikacji i miejsce zapisu wpisów.') },
              { x: 92, y: 32, at: 39, text: amedareText('Read the privacy policy.', 'Przeczytaj politykę prywatności.') },
              { x: 9, y: 37, at: 52, text: amedareText('Review the terms of use.', 'Zapoznaj się z regulaminem.') },
              { x: 92, y: 42, at: 58, text: amedareText('Contact support by email.', 'Napisz do pomocy technicznej.') },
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
          'New subscribers can try the full notebook free for 14 days. The plan screen shows the monthly and annual options, the price and the first billing date. Unless you cancel renewal, the App Store charges for the selected plan after the trial.',
          'Nowi subskrybenci mogą przez 14 dni bezpłatnie korzystać z całego zeszytu. Ekran wyboru pokazuje plan miesięczny i roczny, cenę oraz datę pierwszej płatności. Po okresie próbnym App Store pobierze opłatę za wybrany plan, jeśli odnowienie pozostanie włączone.',
        ),
        amedareText(
          'When access expires, the notebook becomes read-only. You can still browse previous entries and reflections. Renewing restores editing. The screenshots show sample prices in Polish złoty.',
          'Po wygaśnięciu dostępu zeszyt przechodzi w tryb tylko do odczytu. Nadal można przeglądać wcześniejsze wpisy i refleksje. Odnowienie subskrypcji przywraca edycję. Na zrzutach widać przykładowe ceny w złotych.',
        ),
      ],
      phones: [
        { src: amedareScreen('monthly'), label: amedareText('Monthly plan', 'Plan miesięczny') },
        { src: amedareScreen('annual'), label: amedareText('Annual plan', 'Plan roczny') },
        { src: amedareScreen('expired'), label: amedareText('Read-only access', 'Tryb tylko do odczytu') },
      ],
    },
    {
      id: 'storage',
      title: amedareText('Local data storage', 'Lokalny zapis danych'),
      paragraphs: [amedareText(
        'I built Amedare without user accounts or a server for journal entries. SQLite stores habits, sleep, mood and reflections on the iPhone. The App Store handles payments. RevenueCat supplies the available plans and checks subscription access without receiving the contents of the notebook.',
        'Zbudowałem Amedare bez kont użytkowników i bez serwera do przechowywania wpisów. Nawyki, sen, nastrój i refleksje zapisują się w bazie SQLite na iPhonie. Płatności obsługuje App Store. RevenueCat udostępnia ofertę i sprawdza status subskrypcji. Treść zeszytu pozostaje na urządzeniu.',
      )],
    },
    {
      id: 'website',
      title: amedareText('Website · amedare.app', 'Strona internetowa · amedare.app'),
      paragraphs: [amedareText(
        'I carried the squared paper and pencil illustrations over to the website. Visitors can preview the notebook, switch between English and Polish, and check store availability and find support.',
        'Na stronie zachowałem papier w kratkę i ołówkowe ilustracje z aplikacji. Można podejrzeć zeszyt, przełączyć język między polskim i angielskim oraz sprawdzić dostępność aplikacji w sklepach i znaleźć pomoc.',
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
