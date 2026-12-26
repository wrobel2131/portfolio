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
    'Software Engineer': 'Inżynier oprogramowania',
    'I write code at work.': 'Piszę kod w pracy.',
    'And apparently at home, too.': 'I najwyraźniej w domu też.',
    'About and contact': 'O mnie i kontakt',
    'See all projects': 'Zobacz wszystkie projekty',
    'About me': 'O mnie',
    'About me.': 'O mnie.',
    'Contact': 'Kontakt',
    'My Projects': 'Moje projekty',
    'Meet Dawid': 'Poznaj Dawida',
    'Get in touch': 'Skontaktuj się',
    'Email LinkedIn GitHub Instagram': 'E-mail LinkedIn GitHub Instagram',
    'Privacy': 'Prywatność',
    'Privacy policy': 'Polityka prywatności',
    'Close': 'Zamknij',
    'This site uses no analytics scripts or advertising cookies.': 'Na stronie nie ma skryptów analitycznych ani reklamowych plików cookie.',
    'I’m Dawid Wróbel, the data controller. You can reach me at': 'Administratorem danych jest Dawid Wróbel. Napisz do mnie na',
    'Your settings': 'Twoje ustawienia',
    'When you switch language or theme, your browser saves that choice on your device for this tab’s session. The settings stay on your device.':
      'Gdy zmienisz język lub motyw, przeglądarka zapamięta Twój wybór na czas sesji tej karty. Ustawienia zostają na Twoim urządzeniu.',
    'Hosting': 'Hosting',
    'Cloudflare uses your IP address and technical request data to deliver and protect the site. Retention depends on the type of data, its purpose and legal requirements.':
      'Cloudflare potrzebuje Twojego adresu IP i danych technicznych żądania, aby wyświetlić stronę i chronić ją przed nadużyciami. Okres przechowywania zależy od rodzaju danych, celu ich użycia i wymogów prawa.',
    'Email and links': 'E-mail i linki',
    'Emailing me is optional. I use Gmail to reply and keep your address and message until I’ve resolved your enquiry. External sites have their own privacy policies.':
      'Kontakt jest dobrowolny. Jeśli do mnie napiszesz, odpowiem przez Gmail. Twój adres i wiadomość przechowuję do zakończenia sprawy, której dotyczy zapytanie. Zewnętrzne serwisy mają własne zasady prywatności.',
    'Legal basis and data transfers': 'Podstawa prawna i przekazywanie danych',
    'My legitimate interests are running a secure portfolio and responding to enquiries (Article 6(1)(f) GDPR).':
      'Moje prawnie uzasadnione interesy to bezpieczne prowadzenie portfolio i odpowiadanie na zapytania (art. 6 ust. 1 lit. f RODO).',
    'Providers may process data outside the EEA, including in the US. Safeguards include adequacy decisions or standard contractual clauses. For details, see':
      'Dostawcy mogą przetwarzać dane poza EOG, m.in. w USA. Korzystają z decyzji o odpowiednim stopniu ochrony lub standardowych klauzul umownych. Szczegóły znajdziesz w dokumentach',
    'and': 'i',
    'Your rights': 'Twoje prawa',
    'You can request access, correction, erasure or restriction of processing by email. You can also lodge a complaint with a supervisory authority, such as the President of the Polish Data Protection Office (UODO).':
      'Możesz napisać do mnie w sprawie dostępu do danych, ich sprostowania, usunięcia lub ograniczenia przetwarzania. Możesz też złożyć skargę do organu nadzorczego, w Polsce do Prezesa UODO.',
    'You can object to processing based on legitimate interests on grounds relating to your particular situation.':
      'Ze względu na swoją szczególną sytuację możesz wnieść sprzeciw wobec przetwarzania danych opartego na prawnie uzasadnionym interesie.',
    '← Home': '← Strona główna',
    'Contact ↗': 'Kontakt ↗',
    'About me ↗': 'O mnie ↗',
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
    'Mobile app': 'Aplikacja',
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
  };
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  function store(key, value) {
    try { sessionStorage.setItem('david-portfolio-' + key, value); }
    catch { /* The preference still works for the open page. */ }
  }

  let language = initialLanguage;
  let savedTheme = initialTheme;
  let theme = root.dataset.theme;
  let typingTimer;
  let subtitleTimer;
  let entered = false;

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

  function localize(root) {
    for (const node of root.querySelectorAll('[data-copy]')) node.textContent = translate(node.dataset.copy);
    for (const node of root.querySelectorAll('[data-copy-label]')) node.setAttribute('aria-label', translate(node.dataset.copyLabel));
    for (const node of root.querySelectorAll('[data-copy-alt]')) node.alt = translate(node.dataset.copyAlt);
  }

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
    localize(document);
    for (const button of document.querySelectorAll('[data-language]')) button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }

  function renderTheme() {
    if (root.dataset.theme === theme || reducedMotion.matches || !document.startViewTransition) {
      applyTheme();
      return;
    }
    // A rapid second click can cancel the first snapshot.
    document.startViewTransition(applyTheme).ready.catch(error => {
      if (error.name !== 'AbortError') throw error;
    });
  }

  function applyTheme() {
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

  function enterPortfolio() {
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
    // Wait only for assets visible on entry, with a fallback for slow connections.
    const assets = [document.fonts.ready, ...Array.from(
      document.querySelectorAll('.panel:not([inert]) .hotspot img'), image => image.decode()
    )];
    const deadline = setTimeout(enter, 1240);
    let loaded = 0;
    for (const asset of assets) {
      const advance = () => {
        if (entered) return;
        const progress = Math.round(++loaded / assets.length * 100);
        bar.style.width = progress + '%';
        percent.textContent = progress + '%';
        if (loaded === assets.length) {
          clearTimeout(deadline);
          enter();
        }
      };
      asset.then(advance, advance);
    }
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
    Object.assign(polish, dogklejkiPolish, spoovePolish, amedarePolish);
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
  }

  return { copy, setImage, translate, localize, initialize, enterPortfolio };
})();
