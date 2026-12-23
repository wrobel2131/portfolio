const spoovePolish = {
  'Mobile app': 'Aplikacja mobilna',
  'Founder and backend developer': 'Założyciel i programista backendu',
  'Around May 2026 – present': 'Około maja 2026 – obecnie',
  'iOS and Android': 'iOS i Android',
};

function spooveCopy(en, pl) {
  spoovePolish[en] = pl;
  return en;
}

function spooveScreen(name, en, pl, poster) {
  const base = 'projects/spoove/';
  const label = spooveCopy(en, pl);
  if (poster) return { src: base + name + '.gif', poster: base + poster + '.webp', label, duration: name === 'pay' ? 5150 : 4290 };
  return { src: base + name + '.webp', label };
}

function spooveSequence(en, pl, ...names) {
  const frames = names.map(name => 'projects/spoove/' + name + '.webp');
  return {src: frames[0], frames, label: spooveCopy(en, pl)};
}

const spooveStaging = {
  href: 'https://staging.spoove.io/',
  label: spooveCopy('Open staging (sign-in required)', 'Otwórz staging (wymaga logowania)'),
};

const spooveProject = {
  slug: 'spoove',
  title: 'Spoove',
  category: 'Mobile app',
  status: 'In progress',
  summary: spooveCopy(
    'A dating app where people can meet through a sport they both enjoy or join an activity nearby.',
    'Aplikacja randkowa, w której można poznać kogoś przez wspólny sport lub dołączyć do treningu w okolicy.',
  ),
  logo: 'projects/spoove/logo.png',
  background: { light: '#f5f4fc', dark: '#1d1b27' },
  photoLayout: 'case-spoove',
  media: {
    src: 'projects/spoove/welcome.webp',
    width: 804,
    height: 1748,
    sides: ['projects/spoove/sport.webp', 'projects/spoove/swipe.webp'],
    alt: spooveCopy('Spoove on iOS. Choosing a sport, signing in and browsing profiles', 'Spoove na iOS. Wybór dyscypliny, logowanie i przeglądanie profili'),
  },
  links: [spooveStaging],
  facts: [
    ['Role', 'Founder and backend developer'],
    ['Period', 'Around May 2026 – present'],
    ['Platform', 'iOS and Android'],
    ['Status', 'In progress'],
  ],
  technologies: [
    { name: 'Expo', icon: 'projects/spoove/expo.png' },
    { name: 'React Native', icon: 'projects/spoove/react.png' },
    { name: 'Supabase', icon: 'projects/spoove/supabase.png' },
    { name: 'PostgreSQL', icon: 'projects/spoove/postgresql.png' },
  ],
  problem: spooveCopy(
    'A match on a dating app says little about what the other person wants. Are they looking for a relationship, a casual date or just a chat? Even when the conversation goes well, suggesting a first meeting can feel awkward.',
    'Po dopasowaniu w aplikacji randkowej często trudno wyczuć, czego szuka druga osoba. Związku, luźnej randki, a może tylko rozmowy? Nawet gdy dobrze się pisze, czasem trudno zaproponować pierwsze spotkanie.',
  ),
  solution: spooveCopy(
    'Spoove lets people say what they are looking for and show how they like to train. If both play tennis, the first invitation can be as simple as “Want to play a set on Saturday?”',
    'W Spoove można napisać, czego się szuka, i pokazać, jak się trenuje. Jeśli obie osoby grają w tenisa, wystarczy zapytać „Masz ochotę zagrać seta w sobotę?”',
  ),
  contribution: [
    spooveCopy('I founded the project, defined its functional requirements and chose the technology stack.',
      'Założyłem projekt, przygotowałem wymagania funkcjonalne i wybrałem technologie.'),
    spooveCopy('I implemented the Supabase backend and helped establish the API contracts used by the mobile app.',
      'Zaimplementowałem backend w Supabase i współtworzyłem kontrakty API dla aplikacji mobilnej.'),
    spooveCopy('I coordinated the work with a second developer who was responsible for design and the mobile implementation.',
      'Koordynowałem prace z drugim programistą, który odpowiadał za projekt interfejsu i implementację aplikacji mobilnej.'),
  ],
  chapters: [{
    id: 'features',
    title: spooveCopy('App features', 'Funkcje aplikacji'),
    paragraphs: [spooveCopy(
      'These previews use the iOS app components with sample profiles and conversations.',
      'Na ekranach z symulatora iOS widać przykładowe profile i rozmowy.',
    )],
    features: [{
      title: spooveCopy('Signing in', 'Logowanie'),
      paragraphs: [spooveCopy(
        'Sign in with Apple or Google, or enter an email address. Spoove sends a one-time code to that address.',
        'Można zalogować się przez Apple lub Google albo podać adres e-mail. Spoove wysyła na ten adres jednorazowy kod.',
      )],
      phones: [
        spooveSequence('Signing in with email', 'Logowanie e-mailem', 'welcome', 'email'),
      ],
      guide: {
        ...spooveScreen('welcome', 'Sign-in options', 'Metody logowania'),
        points: [
          { x: 65, y: 70, text: spooveCopy('Use your Apple Account.', 'Zaloguj się kontem Apple.') },
          { x: 14, y: 78, text: spooveCopy('Choose a Google account.', 'Wybierz konto Google.') },
          { x: 65, y: 86, text: spooveCopy('Request a code by email.', 'Poproś o kod na e-mail.') },
        ],
      },
    }, {
      title: spooveCopy('Setting up a profile', 'Tworzenie profilu'),
      paragraphs: [
        spooveCopy(
          'First, enter your name, date of birth and gender, then choose who you want to meet. Pick your main sport and add your skill level, training frequency and preferred time of day.',
          'Na początku podajesz imię, datę urodzenia i płeć, a potem wybierasz, kogo chcesz poznać. Wskazujesz główną dyscyplinę, swój poziom, liczbę treningów w tygodniu i ulubioną porę dnia.',
        ),
        spooveCopy(
          'Next come photos, location, distance and age preferences, notification settings, terms and a short bio. Optional steps cover height, weight, education, relationship goals, other sports, interests and lifestyle.',
          'Dalej dodajesz zdjęcia, ustawiasz lokalizację, zasięg, przedział wieku i powiadomienia, akceptujesz regulamin i uzupełniasz opis. Możesz też podać wzrost, wagę, wykształcenie, oczekiwania wobec relacji, inne dyscypliny, zainteresowania i informacje o stylu życia.',
        ),
      ],
      phones: [
        spooveSequence('Introductions', 'Podstawowe informacje', 'first', 'preferences'),
        spooveSequence('Sport and training', 'Sport i treningi', 'sport', 'details'),
        spooveSequence('Search and notifications', 'Wyszukiwanie i powiadomienia', 'setup', 'permissions'),
        spooveSequence('Bio and intentions', 'Opis i oczekiwania', 'bio', 'relationship'),
      ],
      guide: {
        ...spooveScreen('details', 'Training habits', 'Preferencje treningowe'),
        points: [
          { x: 92, y: 39, text: spooveCopy('Select your skill level.', 'Wybierz poziom zaawansowania.') },
          { x: 9, y: 47, text: spooveCopy('How often do you train?', 'Jak często trenujesz?') },
          { x: 92, y: 55, text: spooveCopy('Pick a time of day.', 'Wskaż ulubioną porę dnia.') },
        ],
      },
    }, {
      title: spooveCopy('Browsing profiles', 'Przeglądanie profili'),
      paragraphs: [spooveCopy(
        'Swipe right to like someone, left to pass or up to start a sports challenge. Tap the sides of the photo to browse the gallery.',
        'Przesuń kartę w prawo, żeby polubić profil, w lewo, żeby go pominąć, lub w górę, żeby wybrać sportowe wyzwanie. Dotknij krawędzi zdjęcia, żeby przejrzeć galerię.',
      )],
      phones: [spooveScreen('motion', 'Liking and passing on a profile', 'Polubienie i pominięcie profilu', 'swipe')],
      guide: {
        ...spooveScreen('swipe', 'Profile controls', 'Przyciski na karcie profilu'),
        points: [
          { x: 6, y: 10, text: spooveCopy('Check your location or change city with Elite.', 'Sprawdź lokalizację lub zmień miasto w Elite.') },
          { x: 94, y: 10, text: spooveCopy('Filter profiles.', 'Filtruj profile.') },
          { x: 22, y: 74.5, at: 57, vertical: true, text: spooveCopy('View the bio and sports.', 'Zobacz opis i dyscypliny.') },
          { x: 11, y: 82, at: 77, text: spooveCopy('Undo a swipe with Elite.', 'Cofnij ruch w Elite.') },
          { x: 30, y: 84.5, at: 89, vertical: true, text: spooveCopy('Pass on this profile.', 'Pomiń profil.') },
          { x: 50, y: 78, at: 60, vertical: true, text: spooveCopy('Propose a sports challenge.', 'Zaproponuj sportowe wyzwanie.') },
          { x: 70, y: 84.5, at: 89, vertical: true, text: spooveCopy('Like the profile. A mutual like opens a chat.', 'Polub profil. Wzajemne polubienie otwiera czat.') },
          { x: 89, y: 82, at: 77, text: spooveCopy('React to a photo with a message.', 'Dodaj wiadomość do zdjęcia.') },
        ],
      },
    }, {
      title: spooveCopy('Visits and likes', 'Wizyty i polubienia'),
      paragraphs: [spooveCopy(
        'The eye tab shows who viewed your profile and how often. The heart tab collects likes, photo reactions and challenges. The free plan blurs the photos and hides names. Elite lets you open the profiles in both tabs.',
        'W zakładce z okiem widać wizyty na profilu i ich liczbę. Pod sercem znajdziesz polubienia, reakcje na zdjęcia i wyzwania. W darmowym planie zdjęcia są rozmyte, a imiona ukryte. W Elite możesz otwierać profile z obu zakładek.',
      )],
      phones: [
        spooveSequence('Free · Visits and likes', 'Plan darmowy · Wizyty i polubienia', 'visitsFree', 'likesFree'),
        spooveSequence('Elite · Visits and likes', 'Elite · Wizyty i polubienia', 'visits', 'likes'),
      ],
      guide: {
        ...spooveScreen('visits', 'Profile activity tabs', 'Zakładki aktywności na profilu'),
        points: [
          { x: 27, y: 17, text: spooveCopy('Likes, reactions and challenges.', 'Polubienia, reakcje i wyzwania.') },
          { x: 73, y: 17, text: spooveCopy('People who viewed your profile.', 'Osoby, które odwiedziły Twój profil.') },
          { x: 80, y: 25, text: spooveCopy('Visit count and most recent visit.', 'Liczba wizyt i czas ostatnich odwiedzin.') },
        ],
      },
    }, {
      title: spooveCopy('Organising an activity', 'Tworzenie aktywności'),
      paragraphs: [spooveCopy(
        'Anyone planning a run can choose the sport, date, time, meeting point and skill level, then describe the route and pace. People nearby can ask to join without a dating match.',
        'Planując wspólny bieg, wybierasz dyscyplinę, datę, godzinę, miejsce zbiórki i poziom zaawansowania. W opisie możesz podać trasę i tempo. Osoby z okolicy mogą poprosić o dołączenie bez wcześniejszego dopasowania.',
      )],
      phones: [spooveSequence('A 5 km run in Warsaw', 'Bieg na 5 km w Warszawie', 'activity-start', 'activity-sport', 'activity-date', 'activity')],
      guide: {
        ...spooveScreen('activity', 'Activity form', 'Formularz aktywności'),
        points: [
          { x: 11, y: 24, text: spooveCopy('Choose a sport.', 'Wybierz dyscyplinę.') },
          { x: 80, y: 36, text: spooveCopy('Set the date and time.', 'Ustal termin i godzinę.') },
          { x: 46, y: 53, text: spooveCopy('Pin the meeting point.', 'Zaznacz miejsce zbiórki.') },
          { x: 78, y: 77, text: spooveCopy('Set the skill level.', 'Określ poziom zaawansowania.') },
          { x: 10, y: 95, text: spooveCopy('Describe the route and pace.', 'Opisz trasę i tempo.') },
        ],
      },
    }, {
      title: spooveCopy('Matches and messages', 'Dopasowania i wiadomości'),
      paragraphs: [spooveCopy(
        'New matches appear above the conversation list. Open a chat to agree on a time and meeting spot, send a voice message or reply to a particular message.',
        'Nad listą rozmów pojawiają się nowe dopasowania. Na czacie można ustalić godzinę i miejsce spotkania, nagrać wiadomość głosową albo odpowiedzieć na konkretną wiadomość.',
      )],
      phones: [
        spooveSequence('Making plans for tennis', 'Umawianie się na tenisa', 'chats', 'thread'),
      ],
      guide: {
        ...spooveScreen('chats', 'Matches and conversations', 'Dopasowania i rozmowy'),
        points: [
          { x: 20, y: 17, text: spooveCopy('Find a match or conversation.', 'Znajdź osobę lub rozmowę.') },
          { x: 78, y: 28, text: spooveCopy('Start a chat with a new match.', 'Napisz do nowo poznanej osoby.') },
          { x: 26, y: 40, text: spooveCopy('Continue a conversation.', 'Wróć do rozmowy.') },
          { x: 93, y: 51, text: spooveCopy('Unread messages.', 'Nieprzeczytane wiadomości.') },
        ],
      },
    }, {
      title: spooveCopy('Inside a chat', 'W rozmowie'),
      guide: {
        ...spooveScreen('thread', 'Chat controls', 'Opcje rozmowy'),
        points: [
          { x: 19, y: 10, text: spooveCopy('See who you are chatting with.', 'Sprawdź, z kim rozmawiasz.') },
          { x: 92, y: 10, text: spooveCopy('Open chat options.', 'Otwórz opcje rozmowy.') },
          { x: 8, y: 92, text: spooveCopy('Write a message.', 'Wpisz wiadomość.') },
          { x: 89, y: 92, text: spooveCopy('Record a voice message.', 'Nagraj wiadomość głosową.') },
        ],
      },
    }, {
      title: spooveCopy('Profile and settings', 'Profil i ustawienia'),
      paragraphs: [spooveCopy(
        'The pencil opens the profile editor for photos, bio and sports. The gear leads to account, subscription, language, appearance, privacy and notification settings.',
        'Ołówek otwiera edycję zdjęć, opisu i dyscyplin. Pod ikoną koła zębatego są ustawienia konta, subskrypcji, języka, wyglądu, prywatności i powiadomień.',
      )],
      phones: [
        spooveSequence('From profile to settings', 'Z profilu do ustawień', 'profile', 'settings'),
      ],
      guide: {
        ...spooveScreen('profile', 'My profile', 'Mój profil'),
        points: [
          { x: 89, y: 11, text: spooveCopy('Open settings.', 'Otwórz ustawienia.') },
          { x: 14, y: 75, text: spooveCopy('View profile photos.', 'Zobacz zdjęcia na profilu.') },
          { x: 87, y: 85, text: spooveCopy('Edit your profile.', 'Edytuj profil.') },
        ],
      },
    }, {
      title: spooveCopy('Settings', 'Ustawienia'),
      guide: {
        ...spooveScreen('settings', 'Settings menu', 'Menu ustawień'),
        points: [
          { x: 10, y: 25, text: spooveCopy('Manage Elite, language and theme.', 'Zarządzaj Elite, językiem i motywem.') },
          { x: 84, y: 38, text: spooveCopy('Change notification preferences.', 'Dostosuj powiadomienia.') },
          { x: 10, y: 46, text: spooveCopy('Review privacy settings.', 'Sprawdź ustawienia prywatności.') },
          { x: 85, y: 80, text: spooveCopy('Sign out on this device.', 'Wyloguj się na tym urządzeniu.') },
        ],
      },
    }],
  }, {
    id: 'monetization',
    title: spooveCopy('Monetization', 'Monetyzacja'),
    paragraphs: [spooveCopy(
      'Matching and messaging are free. Spoove Elite is available as a weekly, monthly or annual subscription. The preview uses example prices. The store supplies the final price.',
      'Dopasowania i rozmowy są bezpłatne. Subskrypcję Spoove Elite można wykupić na tydzień, miesiąc lub rok. W podglądzie widać przykładowe ceny. Ostateczną cenę podaje sklep.',
    )],
    phones: [
      spooveSequence('Opening a hidden like brings up Elite', 'Próba otwarcia ukrytego polubienia wyświetla ofertę Elite', 'likesFree', 'paymonthly'),
      spooveScreen('pay', 'Choosing a billing period', 'Wybór okresu rozliczeniowego', 'paymonthly'),
    ],
    comparison: {
      headers: [spooveCopy('Feature', 'Funkcja'), spooveCopy('Free', 'Plan darmowy'), 'Spoove Elite'],
      rows: [
        [spooveCopy('Likes sent', 'Wysłane polubienia'), spooveCopy('30 per day', '30 dziennie'), spooveCopy('Unlimited', 'Bez limitu')],
        [spooveCopy('Visits and likes', 'Wizyty i polubienia'), spooveCopy('Blurred photos', 'Rozmyte zdjęcia'), spooveCopy('Full profiles', 'Pełne profile')],
        [spooveCopy('Undo a swipe', 'Cofanie ruchu'), spooveCopy('No', 'Nie'), spooveCopy('Yes', 'Tak')],
        [spooveCopy('Photo reactions and challenges', 'Reakcje na zdjęcia i wyzwania'), 'No', 'Yes'],
        [spooveCopy('Change city', 'Zmiana miasta'), 'No', 'Yes'],
        [spooveCopy('Create an activity', 'Tworzenie aktywności'), spooveCopy('Once every 7 days', 'Raz na 7 dni'), spooveCopy('Once a day', 'Raz dziennie')],
        [spooveCopy('Request to join', 'Prośba o dołączenie'), 'Once every 7 days', 'Once a day'],
      ],
    },
  }, {
    id: 'staging',
    title: spooveCopy('Staging and API testing', 'Staging i testy API'),
    paragraphs: [spooveCopy(
      'The staging site requires an email access code. In a separate local web app, I can test the same backend operations the mobile client uses and inspect the API request and response for each step.',
      'Dostęp do strony stagingowej wymaga kodu z e-maila. W osobnej lokalnej aplikacji internetowej mogę testować operacje backendu używane przez aplikację mobilną i sprawdzać treść żądań oraz odpowiedzi API.',
    )],
    photos: [
      spooveScreen('staging', 'Spoove staging · Access screen', 'Spoove staging · Ekran dostępu'),
      spooveScreen('reference', 'Local API test panel', 'Lokalny panel do testowania API'),
    ],
    sources: [spooveStaging],
  }],
};
