const portfolioPreferences = (() => {
  const polish = {
    'Photo and video gallery': 'Galeria zdjęć i filmów',
    'Next slide': 'Następny slajd',
    'Previous slide': 'Poprzedni slajd',
    'Bench press at the gym': 'Wyciskanie na ławce na siłowni',
    'Pause video': 'Wstrzymaj film',
    'Play video': 'Odtwórz film',
    'Replay video': 'Odtwórz film ponownie',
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
    'Meet Dawid': 'Poznaj Dawida',
    'Get in touch': 'Skontaktuj się',
    'Email LinkedIn GitHub Instagram': 'E-mail LinkedIn GitHub Instagram',
    '← Home': '← Strona główna',
    'Contact ↗': 'Kontakt ↗',
    'About me ↗': 'O mnie ↗',
    'Sample project': 'Przykładowy projekt',
    'The problem': 'Problem',
    'How it works': 'Jak to działa',
    'What comes next': 'Co dalej',
    'Project type': 'Typ projektu',
    'Focus': 'Obszar',
    'Software engineering': 'Inżynieria oprogramowania',
    'I’m a Java Backend Engineer with experience designing, building, and maintaining microservices, primarily in the financial sector.': 'Jako Java Backend Engineer projektuję, tworzę i utrzymuję mikroserwisy, głównie w sektorze finansowym.',
    'I started my career writing code without AI assistance. Today, AI is part of my everyday workflow. In my spare time, I work on personal projects and experiment with AI.': 'Kiedy zaczynałem karierę, pisałem kod bez pomocy AI. Dziś korzystam z niej na co dzień. Po godzinach rozwijam własne projekty i eksperymentuję w nich z AI.',
    'Tech stack': 'Technologie',
    'Built, deployed, and maintained services in production.': 'Tworzyłem, wdrażałem i utrzymywałem usługi na produkcji.',
    'Set up monitoring dashboards and alerts for new and existing services.': 'Skonfigurowałem panele monitoringu i alerty dla nowych oraz istniejących usług.',
    'Investigated and resolved time-sensitive production issues.': 'Diagnozowałem i usuwałem pilne awarie produkcyjne.',
    'Adopted AI tools as part of my daily development workflow.': 'Włączyłem narzędzia AI do codziennej pracy programistycznej.',
    'Built Spring Boot microservices from scratch for a banking platform.': 'Tworzyłem od podstaw mikroserwisy w Spring Boot dla platformy bankowej.',
    'Maintained an existing service alongside new development.': 'Równolegle z pracą nad nowymi funkcjami utrzymywałem istniejącą usługę.',
    'Started as an intern building an internal identity and access management system with Spring Boot.': 'Zacząłem od stażu, podczas którego tworzyłem w Spring Boot wewnętrzny system zarządzania tożsamością i dostępem.',
    'Expanded into full-stack development by building the Angular UI.': 'Rozszerzyłem zakres pracy o frontend, tworząc interfejs użytkownika w Angularze.',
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
    'Playing Counter-Strike in front of a crowd': 'Gra w Counter-Strike przed publicznością',
    'Dawid wearing sunglasses and a white T-shirt': 'Dawid w okularach przeciwsłonecznych i białym T-shircie',
    'Rottweiler lying on a wooden floor with a ball in his mouth': 'Rottweiler leży na drewnianej podłodze z piłką w pysku',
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
    'Contents': 'Spis treści',
    'Overview': 'Przegląd',
    'Problem and solution': 'Problem i rozwiązanie',
    'What the shop needed': 'Co było potrzebne',
    'How the shop works': 'Jak działa sklep',
    'My contribution': 'Mój wkład',
    'Role': 'Rola',
    'Period': 'Okres',
    'Platform': 'Platforma',
    'Technologies': 'Technologie',
    'Status': 'Status',
    'In progress': 'W trakcie',
    'Online shop': 'Sklep internetowy',
    'Visit the site': 'Otwórz stronę',
    'An online shop with illustrated sticker sets for dog lovers, organized by breed.':
      'Sklep internetowy z zestawami ilustrowanych naklejek dla miłośników psów, uporządkowanymi według ras.',
    'A tour of Dogklejki, from the homepage and information pages through the shop to checkout':
      'Przejście przez stronę główną Dogklejek i podstrony informacyjne, a następnie przez sklep do kasy',
    'Featured sets on the homepage': 'Polecane zestawy na stronie głównej',
    'Doberman product page': 'Karta zestawu Doberman',
    'About the shop': 'O nas',
    'The idea is to turn each sticker purchase into a small contribution to dogs in shelters. I set aside part of the proceeds so the shop can support shelters as orders come in.':
      'Chciałem, żeby kupno naklejek było też prostym sposobem na pomoc psom w schroniskach. Dlatego z zakupów w Dogklejkach odkładam część wpływów na ten cel.',
    'I built a custom WooCommerce plugin that counts completed orders and adds the amount set aside from those orders to a running total. The page shows that total, and the funds collected will be transferred to shelters.':
      'Napisałem własną wtyczkę do WooCommerce. Wtyczka uwzględnia zrealizowane zamówienia i dolicza przeznaczoną z nich część wpływów do wspólnej puli. Na stronie widać aktualną sumę, a zebrane środki trafią do schronisk.',
    'I chose it for its price and low ink consumption when printing test sheets and full sets.':
      'Wybrałem go ze względu na cenę i wydajność tuszu przy drukowaniu prób i całych zestawów.',
    'VEVOR cold laminator': 'Laminator VEVOR na zimno',
    'I wanted firm, even pressure and cold lamination. This manual model was easy to use and fit my budget.':
      'Zależało mi na mocnym, równym docisku i laminowaniu na zimno. Ten ręczny model jest prosty w obsłudze i mieścił się w budżecie.',
    'I chose it because it was easy to use for cutting the stickers to shape.':
      'Wybrałem go ze względu na prostą obsługę przy wycinaniu naklejek po obrysie.',
    'Help with us': 'Pomagaj z nami',
    'Sticker catalog': 'Katalog naklejek',
    'Checkout and order summary': 'Kasa i podsumowanie zamówienia',
    'Sticker sets ready to pack': 'Zestawy gotowe do pakowania',
    'Workshop photo coming later': 'Miejsce na zdjęcie z pracowni',
    'Product imagery is provisional while the shop is in development.':
      'Zdjęcia produktowe w sklepie są na razie poglądowe.',
    'Shop development and operations': 'Tworzenie i prowadzenie sklepu',
    'Late 2025 – present': 'Koniec 2025 – obecnie',
    'Someone looking for stickers of their dog’s breed needs an easy way to find the right set and see what it includes.':
      'Kto szuka naklejek ze swoją ulubioną rasą psa, powinien łatwo znaleźć odpowiedni zestaw i zobaczyć jego zawartość.',
    'Dogklejki organizes sets by breed and gives each set its own product page with a gallery, availability and an option to add the set to the cart.':
      'Dogklejki grupują zestawy według ras. Karta każdego zestawu pokazuje galerię, dostępność i pozwala dodać go do koszyka.',
    'I’m responsible for building and running the online shop.':
      'Odpowiadam za stworzenie strony i prowadzenie sklepu internetowego.',
    'I design, produce and pack the sticker sets.':
      'Projektuję, produkuję i pakuję zestawy naklejek.',
    'The catalog': 'Katalog zestawów',
    'Sticker production': 'Produkcja naklejek',
    'Learning to make the stickers took several rounds of test prints. I tried papers mostly from Amazon and suppliers in China. Plenty looked fine at first, but fell short on durability, color or print quality. After comparing the results, I settled on a paper that met all three criteria.':
      'Zanim nauczyłem się robić naklejki tak, jak chciałem, zrobiłem kilka rund próbnych wydruków. Testowałem papiery głównie z Amazona i od dostawców z Chin. Sporo z nich wyglądało dobrze na pierwszy rzut oka, ale odpadało przy porównaniu trwałości, kolorów albo jakości wydruku. Dopiero po tych próbach wybrałem papier, który sprawdził się pod każdym z tych względów.',
    'I finish the prints with ORAGUARD 215, a 75 µm polymeric PVC overlaminate with UV protection. ORAFOL also lists resistance to water in its room-temperature tests.':
      'Wydruki zabezpieczam laminatem ORAGUARD 215. To folia z polimerowego PVC o grubości 75 µm, która chroni przed promieniowaniem UV. ORAFOL podaje też odporność folii na wodę w testach w temperaturze pokojowej.',
    'ORAFOL technical data': 'Karta techniczna ORAFOL',
    'Once a design is ready, I print it on an Epson EcoTank ET-2850. I laminate the sheet and cut around each illustration with a Silhouette Cameo 4, then put the finished stickers into sets and pack them for shipping.':
      'Gotowy projekt drukuję na Epsonie EcoTank ET-2850. Nakładam laminat i wycinam ilustracje po obrysie na Silhouette Cameo 4. Na koniec kompletuję naklejki w zestawy i pakuję je do wysyłki.',
    'Equipment': 'Sprzęt',
    'Reference photos. The laminator is an example from Leroy Merlin.':
      'Zdjęcia poglądowe. Laminator to przykładowy model z Leroy Merlin.',
    'The homepage highlights featured and recently added sets. Each product page shows the set and a gallery of examples, such as a sticker on a laptop, water bottle or notebook.':
      'Na stronie głównej można zobaczyć polecane i ostatnio dodane zestawy. Karty produktów pokazują zawartość zestawu i przykłady, jak naklejka wygląda na laptopie, bidonie czy notesie.',
    'Previous hint': 'Poprzednia wskazówka',
    'Next hint': 'Następna wskazówka',
    'Features': 'Funkcje',
    'Monetization': 'Monetyzacja',
    'Process diagram': 'Schemat procesu',
    ...dogklejkiPolish,
    ...spoovePolish,
    ...amedarePolish,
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
  let subtitleTimer;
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

  function setImage(image, path) {
    image.dataset.copySrc = path;
    image.src = translate(path);
  }

  const englishTitle = document.title;
  const description = document.querySelector('meta[name="description"]');
  const englishDescription = description.content;

  function renderLanguage() {
    for (const image of document.querySelectorAll('[data-copy-src]')) {
      const path = translate(image.dataset.copySrc);
      if (path !== image.getAttribute('src')) image.src = path;
    }
    root.lang = language;
    document.title = language === 'pl' ? 'Dawid Wróbel — Inżynier oprogramowania' : englishTitle;
    description.content = language === 'pl'
      ? 'Poznaj projekty Dawida Wróbla. Zobacz, jak powstawały sklep internetowy Dogklejki oraz aplikacje Spoove i Amedare.'
      : englishDescription;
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
    clearTimeout(subtitleTimer);
    const hero = document.querySelector('.home .hero');
    hero.classList.remove('typing');
    for (const part of hero.querySelectorAll('.greeting-ink')) part.classList.remove('typing-active');
  }

  function typeGreeting() {
    finishGreeting();
    if (reducedMotion.matches) return;
    const hero = document.querySelector('.home .hero');
    const parts = [...hero.querySelectorAll('.greeting-part')].map(part => ({
      text: Array.from(part.querySelector('.greeting-base').textContent),
      output: part.querySelector('.greeting-ink'),
    }));
    const subtitle = hero.querySelector('.greeting-subtitle');
    const subtitleText = Array.from(subtitle.querySelector('.greeting-base').textContent);
    const subtitleOutput = subtitle.querySelector('.greeting-ink');
    for (const { output } of parts) output.textContent = '';
    subtitleOutput.textContent = '';
    hero.classList.add('typing');
    let index = 0;
    let length = 0;

    function typeSubtitle(length = 1) {
      subtitleOutput.textContent = subtitleText.slice(0, length).join('');
      if (length < subtitleText.length) {
        subtitleTimer = setTimeout(() => typeSubtitle(length + 1), 52);
      }
    }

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
        const subtitleDelay = 80;
        subtitleTimer = setTimeout(typeSubtitle, subtitleDelay);
        typingTimer = setTimeout(finishGreeting, Math.max(2250, subtitleDelay + 52 * subtitleText.length));
      }
    }
    step();
  }

  // Run before the parser reaches any home content or waits for footer scripts.
  function showLoader() {
    const loader = document.querySelector('.entry-loader');
    const label = loader.querySelector('[data-copy]');
    label.textContent = translate(label.dataset.copy);
    loader.hidden = false;

    // Release the overlay if a later script fails before starting the animation.
    document.addEventListener('DOMContentLoaded', dismissLoader, { once: true });
  }

  function dismissLoader() {
    document.querySelector('.entry-loader').hidden = true;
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
    viewport.inert = true;
    document.removeEventListener('DOMContentLoaded', dismissLoader);
  }

  function changeLanguage(next) {
    if (next === language) return;
    language = next;
    store('language', language);
    renderLanguage();
    document.dispatchEvent(new Event('portfolio-language'));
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

  return { copy, setImage, translate, showLoader, initialize };
})();
