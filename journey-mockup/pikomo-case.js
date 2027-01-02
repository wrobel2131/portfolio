const pikomoPolish = {};
const pikomoProject = (() => {
  function text(en, pl) {
    pikomoPolish[en] = pl;
    return en;
  }
  const path = 'projects/pikomo/';
  const screen = name => text(path + name + '-en.webp', path + name + '-pl.webp');
  const status = text('Submitted for Mac App Store review', 'Zgłoszona do weryfikacji w Mac App Store');
  const website = 'https://pikomo.pages.dev/';
  const app = { macbook: true, width: 1684, height: 1244 };
  const clip = (name, alt) => ({
    macbook: true, width: 1264, height: 942, alt,
    src: path + name + '.webp', video: path + name + '.mp4',
  });

  return {
    slug: 'pikomo',
    title: 'Pikomo',
    category: text('Mac app', 'Aplikacja na Maca'),
    summary: text(
      'A Pomodoro timer for Mac. Plan your day, focus on one task and watch your year fill up with green squares.',
      'Minutnik Pomodoro na Maca. Zaplanuj dzień, skup się na jednym zadaniu i zobacz, jak z każdym dniem przybywa zielonych pól w kalendarzu.',
    ),
    status,
    background: { light: '#f4f4e6', dark: '#192622' },
    logo: path + 'logo.png',
    media: {
      ...app, src: screen('desk'),
      alt: text('Pikomo on a MacBook with a 25-minute timer, five tasks and a year of activity.',
        'Pikomo na MacBooku z minutnikiem na 25 minut, pięcioma zadaniami i roczną mapą aktywności.'),
    },
    links: [{ href: website, label: 'Visit the site' }],
    facts: [
      ['Role', text('Designer and developer', 'Projektant i programista')],
      ['Period', text('December 2026 – present', 'Grudzień 2026 – obecnie')],
      ['Platform', 'macOS 14+ · Apple Silicon'],
      ['Status', status],
    ],
    technologies: [
      { name: 'Swift', icon: path + 'swift.svg' },
      { name: 'JavaScript', icon: path + 'javascript.svg' },
      { name: 'HTML', icon: 'technologies/html5.svg' },
      { name: 'CSS', icon: 'technologies/css3.svg' },
      { name: 'StoreKit', icon: path + 'storekit.svg' },
    ],
    problem: text(
      'A timer is useful while you work, but a full task list can get in the way. Hide the window and you lose sight of the next break.',
      'Podczas pracy chcę widzieć, ile czasu zostało do przerwy. Cała lista zadań zajmuje jednak miejsce, a kiedy chowam okno, znika też minutnik.'),
    solution: text(
      'Plan the day at the pixel art desk, then shrink it to a timer that stays above other windows. Bring the desk back to check off a task or add a note.',
      'Na pikselowym biurku planuję dzień. Potem zmniejszam okno do minutnika, który zostaje nad innymi oknami. Wracam do biurka, żeby odhaczyć zadanie albo dopisać notatkę.'),
    contribution: [
      text('I built the desk in HTML, CSS and JavaScript. A Swift app loads it from local files in WKWebView and handles the Mac menu bar, window controls and keyboard shortcuts.',
        'Zbudowałem biurko w HTML, CSS i JavaScripcie. Aplikacja w Swifcie wczytuje je z lokalnych plików w WKWebView i obsługuje pasek menu Maca, przyciski okna oraz skróty klawiaturowe.'),
      text('I made the timer recover elapsed time from the saved start time. Even if you quit Pikomo, reopening it shows where you are in the session.',
        'Do obliczania czasu sesji wykorzystałem zapisaną godzinę startu. Nawet jeśli zamkniesz Pikomo, po ponownym uruchomieniu zobaczysz, ile czasu upłynęło.'),
    ],
    chapters: [
      {
        id: 'timer', title: text('Focus and breaks', 'Skupienie i przerwy'),
        paragraphs: [
          text('Press Start to focus. The break starts automatically, and the next session waits for you. Press ⌘M to switch to the floating timer or return to the desk.',
            'Kliknij Start, żeby rozpocząć sesję. Przerwa ruszy automatycznie, a kolejną sesję zaczniesz samodzielnie. Skrót ⌘M przełącza między biurkiem a małym minutnikiem.'),
          text('Both clips use the English interface, sample tasks and simulated clicks. The clock jumps ahead to show the transition to a break.',
            'Oba nagrania pokazują angielski interfejs, przykładowe zadania i symulowane kliknięcia. Na filmie zegar przyspiesza, żeby pokazać początek przerwy.'),
        ],
        media: [clip('timer', text('Switching to mini mode, pausing and starting a break in dark mode.',
          'Przejście do trybu mini, pauza i początek przerwy w ciemnym motywie.'))],
        guide: {
          macbook: true, src: screen('settings'), label: text('Timer settings in Pikomo', 'Ustawienia minutnika w Pikomo'),
          points: [
            { x: 30, y: 26, text: text('Set focus time from 1 to 180 minutes.', 'Ustaw od 1 do 180 minut skupienia.') },
            { x: 70, y: 46, text: text('Set a break of 1 to 60 minutes.', 'Wybierz od 1 do 60 minut przerwy.') },
            { x: 69, y: 66, text: text('Preview either language instantly.', 'Od razu zobacz zmianę języka.') },
            { x: 30, y: 80, text: text('Leave a tip or turn off reminders.', 'Wesprzyj projekt lub wyłącz sugestie.') },
            { x: 70, y: 88, text: text('Save changes or cancel to undo them.', 'Zapisz zmiany lub cofnij je przez Anuluj.') },
          ],
        },
      },
      {
        id: 'tasks', title: text('Tasks and notes', 'Zadania i notatki'),
        paragraphs: [text('Add a task below the list. Click its title to leave yourself a note or move the task to another day. The note stays with it.',
          'Dodaj zadanie pod listą. Kliknij jego tytuł, żeby dopisać notatkę lub przenieść zadanie na inny dzień. Notatka przeniesie się razem z nim.')],
        media: [clip('tasks', text('Adding a task, editing its note and picking a day on the calendar.',
          'Dodawanie zadania, edycja notatki i wybór dnia w kalendarzu.'))],
        guide: {
          macbook: true, src: screen('edit'), label: text('Editing a drawing task', 'Edycja zadania związanego z rysowaniem'),
          points: [
            { x: 30, y: 31, text: text('Rename the task.', 'Zmień nazwę zadania.') },
            { x: 70, y: 49, text: text('Add details for later.', 'Dopisz szczegóły na później.') },
            { x: 70, y: 72, text: text('Type a date or open the calendar.', 'Wpisz datę lub otwórz kalendarz.') },
            { x: 30, y: 81, text: text('Delete the task.', 'Usuń zadanie.') },
            { x: 70, y: 81, text: text('Save or discard edits.', 'Zapisz lub odrzuć zmiany.') },
          ],
        },
      },
      {
        id: 'activity', title: text('Activity and local storage', 'Aktywność i zapis lokalny'),
        paragraphs: [
          text('Each square represents one day. A minute of focus counts as one point and a completed task adds 15. The shade deepens at 30, 75 and 150 points. Moving a completed task updates both days.',
            'Każde pole to jeden dzień. Minuta skupienia daje punkt, a ukończone zadanie daje 15 punktów. Zieleń ciemnieje przy 30, 75 i 150 punktach. Po przeniesieniu ukończonego zadania Pikomo przelicza wynik obu dni.'),
          text('Pikomo saves tasks, notes, settings, timer state and activity automatically in its macOS container. You can use the desk offline without an account.',
            'Pikomo automatycznie zapisuje zadania, notatki, ustawienia, stan minutnika i historię w kontenerze aplikacji na Macu. Biurko działa bez konta i połączenia z internetem.'),
        ],
        guide: {
          macbook: true, src: screen('history'), label: text('Activity on 30 September and the tasks for that day',
            'Aktywność 30 września i zadania z tego dnia'),
          points: [
            { x: 85, y: 19, darkTarget: true, text: text('Click a square to see that day’s list.', 'Kliknij pole, żeby zobaczyć listę z tego dnia.') },
            { x: 88, y: 77, text: text('Hover to see minutes, sessions and completed tasks.', 'Najedź na dzień, żeby sprawdzić czas, sesje i wykonane zadania.') },
            { x: 13, y: 89, darkTarget: true, text: text('Use the arrow keys and Enter to pick a day.', 'Wybierz dzień strzałkami i zatwierdź Enterem.') },
          ],
        },
      },
      {
        id: 'tips', title: text('Optional tips', 'Dobrowolne wsparcie'),
        paragraphs: [
          text('Every feature is free. In Settings you can leave a one-time tip for a cookie, a coffee or a pizza. StoreKit supplies local prices and handles payment. Once Apple verifies the purchase, Pikomo stops suggesting tips on this Mac.',
            'Wszystkie funkcje są bezpłatne. W ustawieniach można jednorazowo postawić mi ciastko, kawę lub pizzę. StoreKit pobiera lokalne ceny i obsługuje płatność. Po weryfikacji zakupu Pikomo przestaje proponować wsparcie na tym Macu.'),
          text('The screenshots simulate gift selection with sample prices. No payment is made.',
            'Sekwencja zrzutów symuluje wybór prezentu. Ceny są przykładowe, a pokaz nie uruchamia płatności.'),
        ],
        media: [{
          ...app, src: screen('cookie'), frames: ['cookie', 'coffee', 'pizza'].map(screen),
          alt: text('Choosing between a cookie, coffee and pizza in the support panel.', 'Wybór ciastka, kawy lub pizzy w panelu wsparcia.'),
        }],
      },
      {
        id: 'website', title: text('Website', 'Strona internetowa'),
        paragraphs: [text('The landscape changes from day to night. You can switch between English and Polish, read the help pages or leave a tip through Suppi. This sequence shows the theme and language switches.',
          'Krajobraz zmienia się z dziennego na nocny. Można przełączyć język, przeczytać pomoc albo wesprzeć projekt przez Suppi. Sekwencja zrzutów pokazuje zmianę motywu i języka.')],
        sources: [{ href: website, label: 'pikomo.pages.dev' }],
        media: [{
          macbook: 'website', width: 1280, height: 800, src: screen('site'),
          frames: [screen('site'), screen('night'), text(path + 'night-pl.webp', path + 'night-en.webp'),
            text(path + 'site-pl.webp', path + 'site-en.webp')],
          alt: text('Pikomo website in daylight and at night in both languages.', 'Strona Pikomo za dnia i nocą w obu językach.'),
        }],
      },
    ],
  };
})();
