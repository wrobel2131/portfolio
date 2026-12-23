const amedarePolish = {};
function amedareText(english, polish) {
  amedarePolish[english] = polish;
  return english;
}

function amedareScreen(name) {
  const path = `projects/amedare/${name}`;
  return amedareText(`${path}-en.webp`, `${path}-pl.webp`);
}

function amedareSequence(label, ...screens) {
  const frames = screens.map(amedareScreen);
  return { src: frames[0], frames, label };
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
            'intro', 'onboarding', 'walk', 'monthly', 'annual',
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
            'wednesday', 'friday', 'month',
          )],
          guide: {
            src: amedareScreen('month'),
            label: amedareText('Weekly grid and monthly charts', 'Tabela tygodnia i wykresy miesiąca'),
            points: [
              { x: 90, y: 17, text: amedareText('Move to the next week.', 'Przejdź do następnego tygodnia.') },
              { x: 42, y: 28.2, text: amedareText('Tap a cell to cycle through yes, no and blank.', 'Kolejne stuknięcia zmieniają wpis z „tak” na „nie”, a potem czyszczą kratkę.') },
              { x: 93, y: 46, text: amedareText('Open the selected day’s entry.', 'Otwórz wpis z wybranego dnia.') },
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
            'day-empty', 'day-habits', 'day-sleep', 'daily',
          )],
          guide: {
            src: amedareScreen('daily'),
            label: amedareText('Daily entry', 'Wpis dnia'),
            points: [
              { x: 89, y: 33, text: amedareText('Mark each habit yes or no.', 'Zaznacz „tak” lub „nie” przy każdym nawyku.') },
              { x: 73, y: 65, text: amedareText('Adjust sleep in half-hour steps.', 'Zmień czas snu o pół godziny.') },
              { x: 69, y: 81, text: amedareText('Pick one of five moods.', 'Wybierz jeden z pięciu nastrojów.') },
              { x: 24, y: 88, text: amedareText('Save and return to the notebook.', 'Zapisz wpis i wróć do zeszytu.') },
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
            'reflection-empty', 'reflection-win', 'reflection-lesson', 'reflection',
          )],
          guide: {
            src: amedareScreen('reflection'),
            label: amedareText('Editable reflection prompts', 'Pytania do refleksji, które można zmienić'),
            points: [
              { x: 10, y: 18, text: amedareText('Revisit a previous month.', 'Wróć do poprzedniego miesiąca.') },
              { x: 11, y: 26, text: amedareText('Tap a highlighted title to change the question.', 'Stuknij w wyróżniony tytuł, żeby zmienić pytanie.') },
              { x: 85, y: 42, text: amedareText('Remove this question and its answer.', 'Usuń pytanie wraz z odpowiedzią.') },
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
            amedareText('Switching the notebook to dark mode', 'Zmiana wyglądu zeszytu na ciemny'),
            'settings', 'appearance', 'dark', 'settings-dark', 'month-dark',
          )],
          guide: {
            src: amedareScreen('settings'),
            label: amedareText('Settings menu', 'Menu ustawień'),
            points: [
              { x: 9, y: 16, text: amedareText('Change the appearance.', 'Zmień wygląd zeszytu.') },
              { x: 92, y: 21.5, text: amedareText('Check your subscription status.', 'Sprawdź stan subskrypcji.') },
              { x: 9, y: 42, text: amedareText('Contact support by email.', 'Napisz do pomocy technicznej.') },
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
      title: 'amedare.app',
      paragraphs: [amedareText(
        'I carried the squared paper and pencil illustrations over to the website. Visitors can preview the notebook, switch between English and Polish, and check store availability and find support.',
        'Na stronie zachowałem papier w kratkę i ołówkowe ilustracje z aplikacji. Można podejrzeć zeszyt, przełączyć język między polskim i angielskim oraz sprawdzić dostępność aplikacji w sklepach i znaleźć pomoc.',
      )],
      photos: [
        { src: amedareScreen('site'), label: amedareText('Amedare homepage', 'Strona główna Amedare') },
        { src: amedareScreen('site-dark'), label: amedareText('Homepage in dark mode', 'Strona główna w trybie ciemnym') },
      ],
      sources: [{ href: 'https://amedare.app/', label: amedareText('Visit amedare.app', 'Odwiedź amedare.app') }],
    },
  ],
};

Object.assign(amedarePolish, {
  'Founder and sole developer': 'Założyciel i jedyny programista',
  'Early December 2026 – present': 'Początek grudnia 2026 – obecnie',
});
