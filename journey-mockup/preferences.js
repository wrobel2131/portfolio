const portfolioPreferences = (() => {
  const polish = {
    'Portfolio settings': 'Ustawienia portfolio',
    'Language': 'Język',
    'Dark mode': 'Tryb ciemny',
    'Loading portfolio': 'Ładowanie portfolio',
    'Hi, I’m': 'Cześć, tu',
    'Hi, I’m Dawid.': 'Cześć, tu Dawid.',
    'I’m a software engineer.': 'Jestem inżynierem oprogramowania.',
    'About and contact': 'O mnie i kontakt',
    'About me': 'O mnie',
    'About me.': 'O mnie.',
    'Contact': 'Kontakt',
    'My Projects': 'Moje projekty',
    'Projects': 'Projekty',
    'Meet Dawid': 'Poznaj Dawida',
    'Get in touch': 'Skontaktuj się',
    'Email · LinkedIn · GitHub · Instagram': 'E-mail · LinkedIn · GitHub · Instagram',
    '← Home': '← Strona główna',
    'Contact ↗': 'Kontakt ↗',
    'About me ↗': 'O mnie ↗',
    'Sample project': 'Przykładowy projekt',
    'The problem': 'Problem',
    'How it works': 'Jak to działa',
    'What comes next': 'Co dalej',
    'Project type': 'Typ projektu',
    'Focus': 'Obszar',
    'Experience': 'Doświadczenie',
    'Warsaw · Remote': 'Warszawa · Praca zdalna',
    'Kraków · Hybrid': 'Kraków · Praca hybrydowa',
    'January 2026 – present': 'Styczeń 2026 – obecnie',
    'January 2025 – January 2026': 'Styczeń 2025 – styczeń 2026',
    'Full Stack Developer': 'Programista Full Stack',
    'September 2022 – January 2025': 'Wrzesień 2022 – styczeń 2025',
    'IT Intern': 'Stażysta w dziale IT',
    'July – September 2022': 'Lipiec – wrzesień 2022',
    'Education': 'Wykształcenie',
    'Cracow University of Technology': 'Politechnika Krakowska im. Tadeusza Kościuszki',
    'Engineering degree in Computer Science · 2019–2023': 'Inżynier, informatyka · 2019–2023',
    'Away from the desk': 'Poza pracą',
    'After work, you’ll usually find me at the gym or out with my dog. My goal for 2026 was to bench press 180 kg. I got it on December 21, which felt like a pretty good way to wrap up the year.':
      'Po pracy najczęściej można mnie znaleźć na siłowni albo na spacerze z psem. Na 2026 rok postawiłem sobie za cel wycisnąć 180 kg na ławce. Udało się 21 grudnia. Całkiem fajny sposób na zakończenie roku.',
    'Riri, my Rottweiler, just turned two. She loves training, chasing her ball, and belly rubs.':
      'Moja rottweilerka Riri skończyła właśnie dwa lata. Uwielbia treningi, gonienie za piłką i głaskanie po brzuchu.',
    'Portrait of Dawid': 'Portret Dawida',
    'Dawid wearing sunglasses and a white T-shirt': 'Dawid w okularach przeciwsłonecznych i białym T-shircie',
    'Dawid and his Rottweiler taking a break by a park bench': 'Dawid i jego rottweiler odpoczywają przy ławce w parku',
    'Drag the ball to play': 'Przeciągnij piłkę, żeby się pobawić',
    'Throw the tennis ball': 'Rzuć piłkę tenisową',
    'Ready to fetch.': 'Gotowy do aportowania.',
    'Ball thrown.': 'Piłka rzucona.',
    'Ball returned. Ready to fetch again.': 'Piłka wróciła. Możesz rzucić znowu.',
    'Drag to aim, then release.': 'Przeciągnij, żeby wycelować, i puść.',
    'Say hello.': 'Napisz do mnie.',
    'Email': 'E-mail',
    'Open your email app': 'Otwórz aplikację pocztową',
    'Training tracker': 'Dziennik treningowy',
    'Example · In progress': 'Przykład · W trakcie',
    'A lifting journal for logging sets and spotting progress over time.':
      'Dziennik treningu siłowego do zapisywania serii i śledzenia postępów.',
    'Bench press': 'Wyciskanie na ławce',
    'Set 01': 'Seria 01', 'Set 02': 'Seria 02', 'Set 03': 'Seria 03',
    'At the rack, logging a set should be as quick as writing it down. Later, the harder part is finding the sessions worth comparing.':
      'Na siłowni zapisanie serii powinno być tak szybkie jak notatka na papierze. Później trudniej znaleźć treningi, które warto porównać.',
    'The logger keeps weight and reps on one screen. A history view groups sets by lift so you can pull up the last bench session before starting the next one.':
      'Ciężar i liczba powtórzeń są na jednym ekranie. Historia grupuje serie według ćwiczenia, więc przed treningiem łatwo sprawdzić ostatnie wyciskanie.',
    'A useful next step would be a progress view that shows top sets and training volume over time.':
      'Następnym krokiem mógłby być widok najlepszych serii i objętości treningu w czasie.',
    'Dog walk journal': 'Dziennik spacerów z psem',
    'Example · Concept': 'Przykład · Koncepcja',
    'A small journal for favorite routes, quiet spots, and long walks.':
      'Mały dziennik ulubionych tras, spokojnych miejsc i długich spacerów.',
    'Recent walks': 'Ostatnie spacery',
    'Park loop': 'Pętla przez park', 'River path': 'Ścieżka nad rzeką', 'Evening loop': 'Wieczorna pętla',
    'A route name rarely captures what made a walk good. A quiet stretch, a water stop, or a busy crossing can matter more than distance.':
      'Nazwa trasy rzadko mówi, co sprawiło, że spacer był udany. Cichy odcinek, postój na wodę lub ruchliwe przejście mogą być ważniejsze niż dystans.',
    'Each entry keeps the route, duration, and a short note together. Favorite walks are easy to find again when there’s time for a longer outing.':
      'Każdy wpis zawiera trasę, czas i krótką notatkę. Kiedy jest czas na dłuższy spacer, łatwo wrócić do ulubionej trasy.',
    'Saved route groups could make it easier to choose a walk based on available time.':
      'Grupowanie zapisanych tras ułatwiłoby wybór spaceru w zależności od dostępnego czasu.',
    'Deployment dashboard': 'Panel wdrożeń',
    'Example · Shipped': 'Przykład · Wdrożony',
    'A dashboard that shows what’s running across environments.':
      'Panel pokazujący, co działa na poszczególnych środowiskach.',
    'Environments': 'Środowiska',
    'Production': 'Produkcja', 'Healthy': 'Działa', 'Deploying': 'Wdrażanie', 'Preview': 'Podgląd',
    'Ready': 'Gotowe', '✓ ready': '✓ gotowe',
    'When an environment behaves unexpectedly, it takes time to establish which version is running and what changed last.':
      'Gdy środowisko zachowuje się nieoczekiwanie, ustalenie aktualnej wersji i ostatnich zmian zajmuje czas.',
    'A single view puts status, build identifiers, and the most recent deployment together for each environment.':
      'Jeden widok pokazuje status, identyfikator kompilacji i ostatnie wdrożenie dla każdego środowiska.',
    'A deployment history could make it easier to trace a change back to the release that introduced it.':
      'Historia wdrożeń ułatwiłaby ustalenie, w którym wydaniu pojawiła się dana zmiana.',
  };
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  function read(key) {
    try { return localStorage.getItem('david-portfolio-' + key); }
    catch { return null; }
  }

  function store(key, value) {
    try { localStorage.setItem('david-portfolio-' + key, value); }
    catch { /* The preference still works for the open page. */ }
  }

  let language = read('language') === 'pl' ? 'pl' : 'en';
  let savedTheme = read('theme');
  let theme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : systemDark.matches ? 'dark' : 'light';
  let typingTimer;
  let entered = false;
  root.lang = language;
  root.dataset.theme = theme;

  function translate(text) {
    return language === 'pl' ? polish[text] ?? text : text;
  }

  function copy(node, english) {
    node.dataset.copy = english;
    node.textContent = translate(english);
  }

  function renderLanguage() {
    root.lang = language;
    document.title = translate('Hi, I’m Dawid.');
    for (const node of document.querySelectorAll('[data-copy]')) node.textContent = translate(node.dataset.copy);
    for (const node of document.querySelectorAll('[data-copy-label]')) node.setAttribute('aria-label', translate(node.dataset.copyLabel));
    for (const node of document.querySelectorAll('[data-copy-alt]')) node.alt = translate(node.dataset.copyAlt);
    for (const button of document.querySelectorAll('[data-language]')) button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }

  function renderTheme() {
    root.dataset.theme = theme;
    document.querySelector('.theme-switch').setAttribute('aria-pressed', String(theme === 'dark'));
  }

  function finishGreeting() {
    clearTimeout(typingTimer);
    const heading = document.getElementById('home-title');
    heading.classList.remove('typing');
    for (const part of heading.querySelectorAll('.greeting-ink')) part.classList.remove('typing-active');
  }

  function typeGreeting() {
    finishGreeting();
    if (reducedMotion.matches) return;
    const heading = document.getElementById('home-title');
    const parts = [...heading.querySelectorAll('.greeting-part')].map(part => ({
      text: Array.from(part.querySelector('.greeting-base').textContent),
      output: part.querySelector('.greeting-ink'),
    }));
    parts.forEach(({ output }) => { output.textContent = ''; });
    heading.classList.add('typing');
    let index = 0;
    let length = 0;

    function step() {
      const part = parts[index];
      part.output.classList.add('typing-active');
      part.output.textContent = part.text.slice(0, length).join('');
      if (length < part.text.length) {
        length++;
        typingTimer = setTimeout(step, 52);
      } else if (index + 1 < parts.length) {
        part.output.classList.remove('typing-active');
        index++;
        length = 0;
        typingTimer = setTimeout(step, 80);
      } else {
        typingTimer = setTimeout(finishGreeting, 2250);
      }
    }
    step();
  }

  function enterPortfolio() {
    const loader = document.querySelector('.entry-loader');
    const viewport = document.querySelector('.viewport');
    function enter() {
      if (entered) return;
      entered = true;
      viewport.inert = false;
      loader.classList.add('leaving');
      typeGreeting();
      setTimeout(() => { loader.hidden = true; }, reducedMotion.matches ? 0 : 210);
    }
    if (reducedMotion.matches) {
      enter();
      return;
    }
    loader.hidden = false;
    viewport.inert = true;
    const bar = loader.querySelector('.loader-track span');
    const percent = loader.querySelector('.loader-percent');
    const greeting = new Image();
    greeting.src = 'widgets/david-salute.png';
    const assets = [
      document.querySelector('.david-idle').decode(),
      greeting.decode(),
      document.fonts.ready,
    ];
    const minimum = 1160;
    const deadline = 1240;
    let start;
    let assetsReady = false;
    Promise.allSettled(assets).then(() => { assetsReady = true; });

    function paint(time) {
      start ??= time;
      const elapsed = time - start;
      const done = elapsed >= minimum && (assetsReady || elapsed >= deadline);
      const progress = done ? 100 : Math.min(98, Math.floor(elapsed / minimum * 100));
      bar.style.width = progress + '%';
      percent.textContent = progress + '%';
      if (done) setTimeout(enter, 75);
      else requestAnimationFrame(paint);
    }

    requestAnimationFrame(paint);
  }

  function changeLanguage(next) {
    if (next === language) return;
    language = next;
    store('language', language);
    renderLanguage();
    if (entered) typeGreeting();
  }

  function setupLanguageSwitch() {
    const group = document.querySelector('.language-switch');
    const buttons = [...group.querySelectorAll('[data-language]')];
    let pointer;
    let suppressClick = false;

    for (const button of buttons) {
      button.addEventListener('click', event => {
        if (suppressClick && event.detail !== 0) {
          suppressClick = false;
          return;
        }
        changeLanguage(button.dataset.language);
      });
      button.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const index = event.key === 'ArrowLeft' ? 0 : 1;
        changeLanguage(buttons[index].dataset.language);
        buttons[index].focus();
      });
    }

    group.addEventListener('pointerdown', event => {
      const button = event.target.closest('[data-language]');
      if (!button || pointer || event.button !== 0) return;
      suppressClick = false;
      pointer = { id: event.pointerId, x: event.clientX, moved: false };
      button.setPointerCapture(event.pointerId);
    });
    group.addEventListener('pointermove', event => {
      if (!pointer || pointer.id !== event.pointerId) return;
      if (!pointer.moved && Math.abs(event.clientX - pointer.x) < 4) return;
      pointer.moved = true;
      group.classList.add('dragging');
      const bounds = group.getBoundingClientRect();
      const position = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - .5));
      group.style.setProperty('--language-thumb', (position * 100) + '%');
      group.dataset.dragLanguage = position < .5 ? 'en' : 'pl';
    });
    function finish(event) {
      if (!pointer || pointer.id !== event.pointerId) return;
      if (pointer.moved) {
        suppressClick = true;
        if (event.type === 'pointerup') {
          const bounds = group.getBoundingClientRect();
          changeLanguage(event.clientX < bounds.left + bounds.width / 2 ? 'en' : 'pl');
        }
      }
      group.classList.remove('dragging');
      group.style.removeProperty('--language-thumb');
      delete group.dataset.dragLanguage;
      pointer = null;
    }
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) group.addEventListener(event, finish);
  }

  function initialize() {
    renderLanguage();
    renderTheme();
    setupLanguageSwitch();
    document.querySelector('.theme-switch').addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      savedTheme = theme;
      store('theme', theme);
      renderTheme();
    });
    systemDark.addEventListener('change', event => {
      if (savedTheme) return;
      theme = event.matches ? 'dark' : 'light';
      renderTheme();
    });
    reducedMotion.addEventListener('change', event => { if (event.matches) finishGreeting(); });
    enterPortfolio();
  }

  return { copy, initialize };
})();
