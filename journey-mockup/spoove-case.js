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

function spooveScreen(name, en, pl) {
  return { src: 'projects/spoove/' + name + '.webp', label: spooveCopy(en, pl) };
}

function spooveDemo(video, poster, en, pl) {
  return { ...spooveScreen(poster, en, pl), video: 'projects/spoove/' + video + '.mp4' };
}

const spooveStaging = {
  href: 'https://staging.spoove.io/',
  label: spooveCopy('Open staging', 'Otwórz staging'),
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
  links: [{
    href: 'https://spoove.io/pl',
    label: spooveCopy('Visit website', 'Otwórz stronę'),
  }],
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
      'These demos combine iOS screen recordings with simulated interactions. Profiles and conversations use sample data.',
      'W demonstracjach połączyłem nagrania z symulatora iOS z symulacjami interakcji. Profile i rozmowy zawierają przykładowe dane.',
    )],
    features: [{
      title: spooveCopy('Signing in', 'Logowanie'),
      paragraphs: [spooveCopy(
        'Sign in with Apple or Google, or enter an email address. Spoove sends a one-time code to that address.',
        'Można zalogować się przez Apple lub Google albo podać adres e-mail. Spoove wysyła na ten adres jednorazowy kod.',
      )],
      guide: {
        ...spooveScreen('welcome', 'Sign-in options', 'Metody logowania'),
        points: [
          { x: 65, y: 70, text: spooveCopy('Use your Apple Account.', 'Zaloguj się kontem Apple.') },
          { x: 14, y: 78, darkTarget: true, text: spooveCopy('Choose a Google account.', 'Wybierz konto Google.') },
          { x: 65, y: 86, darkTarget: true, text: spooveCopy('Request a code by email.', 'Poproś o kod na e-mail.') },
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
        spooveDemo('name', 'first', 'Entering a name and choosing who to meet', 'Wpisanie imienia i wybór osób do poznania'),
        spooveDemo('sport', 'sport', 'Choosing a sport and training habits', 'Wybór dyscypliny i preferencji treningowych'),
        spooveDemo('search', 'setup', 'Setting the search radius and age range', 'Ustawienie zasięgu i przedziału wieku'),
        spooveDemo('bio', 'bio', 'Writing a bio and selecting a relationship goal', 'Wpisanie opisu i wybór celu znajomości'),
      ],
      guide: {
        ...spooveScreen('details', 'Training habits', 'Preferencje treningowe'),
        points: [
          { x: 92, y: 39, darkTarget: true, text: spooveCopy('Select your skill level.', 'Wybierz poziom zaawansowania.') },
          { x: 9, y: 47, darkTarget: true, text: spooveCopy('How often do you train?', 'Jak często trenujesz?') },
          { x: 92, y: 55, darkTarget: true, text: spooveCopy('Pick a time of day.', 'Wskaż ulubioną porę dnia.') },
        ],
      },
    }, {
      title: spooveCopy('Browsing profiles', 'Przeglądanie profili'),
      paragraphs: [spooveCopy(
        'Swipe right to like someone, left to pass or up to start a sports challenge. Tap the sides of the photo to browse the gallery.',
        'Przesuń kartę w prawo, żeby polubić profil, w lewo, żeby go pominąć, lub w górę, żeby wybrać sportowe wyzwanie. Dotknij krawędzi zdjęcia, żeby przejrzeć galerię.',
      )],
      phones: [spooveDemo('discover', 'swipe', 'Swiping, reacting to a photo, sending a challenge and undoing a like', 'Przesuwanie kart, reakcja na zdjęcie, wysłanie wyzwania i cofnięcie polubienia')],
      guide: {
        ...spooveScreen('swipe', 'Profile controls', 'Przyciski na karcie profilu'),
        points: [
          { x: 6, y: 10, text: spooveCopy('Check your location or change city with Elite.', 'Sprawdź lokalizację lub zmień miasto w Elite.') },
          { x: 94, y: 10, text: spooveCopy('Filter profiles.', 'Filtruj profile.') },
          { x: 22, y: 74.5, at: 57, vertical: true, darkTarget: true, text: spooveCopy('View the bio and sports.', 'Zobacz opis i dyscypliny.') },
          { x: 11, y: 82, at: 77, darkTarget: true, text: spooveCopy('Undo a swipe with Elite.', 'Cofnij ruch w Elite.') },
          { x: 30, y: 84.5, at: 89, vertical: true, darkTarget: true, text: spooveCopy('Pass on this profile.', 'Pomiń profil.') },
          { x: 50, y: 78, at: 60, vertical: true, darkTarget: true, text: spooveCopy('Propose a sports challenge.', 'Zaproponuj sportowe wyzwanie.') },
          { x: 70, y: 84.5, at: 89, vertical: true, darkTarget: true, text: spooveCopy('Like the profile. A mutual like opens a chat.', 'Polub profil. Wzajemne polubienie otwiera czat.') },
          { x: 89, y: 82, at: 77, darkTarget: true, text: spooveCopy('React to a photo with a message.', 'Dodaj wiadomość do zdjęcia.') },
        ],
      },
    }, {
      title: spooveCopy('Visits and likes', 'Wizyty i polubienia'),
      paragraphs: [spooveCopy(
        'The eye tab shows who viewed your profile and how often. The heart tab collects likes, photo reactions and challenges. The free plan blurs the photos and hides names. Elite lets you open the profiles in both tabs.',
        'W zakładce z okiem widać wizyty na profilu i ich liczbę. Pod sercem znajdziesz polubienia, reakcje na zdjęcia i wyzwania. W darmowym planie zdjęcia są rozmyte, a imiona ukryte. W Elite możesz otwierać profile z obu zakładek.',
      )],
      phones: [
        { ...spooveDemo('visitsFree', 'visitsFree', 'Visits and likes on the free plan', 'Wizyty i polubienia w planie darmowym'), tier: 'Free' },
        { ...spooveDemo('visits', 'visits', 'Visits and likes with Elite', 'Wizyty i polubienia w Elite'), tier: 'Elite' },
      ],
      guide: {
        ...spooveScreen('visits', 'Profile activity tabs', 'Zakładki aktywności na profilu'),
        points: [
          { x: 27, y: 17, text: spooveCopy('Likes, reactions and challenges.', 'Polubienia, reakcje i wyzwania.') },
          { x: 73, y: 17, darkTarget: true, text: spooveCopy('People who viewed your profile.', 'Osoby, które odwiedziły Twój profil.') },
          { x: 80, y: 25, text: spooveCopy('Visit count and most recent visit.', 'Liczba wizyt i czas ostatnich odwiedzin.') },
        ],
      },
    }, {
      title: spooveCopy('Organising an activity', 'Tworzenie aktywności'),
      paragraphs: [spooveCopy(
        'Anyone planning a run can choose the sport, date, time, meeting point and skill level, then describe the route and pace. People nearby can ask to join without a dating match.',
        'Planując wspólny bieg, wybierasz dyscyplinę, datę, godzinę, miejsce zbiórki i poziom zaawansowania. W opisie możesz podać trasę i tempo. Osoby z okolicy mogą poprosić o dołączenie bez wcześniejszego dopasowania.',
      )],
      phones: [spooveDemo('activity', 'activity', 'Planning a 5 km run in Warsaw', 'Planowanie biegu na 5 km w Warszawie')],
      guide: {
        ...spooveScreen('activity', 'Activity form', 'Formularz aktywności'),
        points: [
          { x: 11, y: 24, text: spooveCopy('Choose a sport.', 'Wybierz dyscyplinę.') },
          { x: 80, y: 36, text: spooveCopy('Set the date and time.', 'Ustal termin i godzinę.') },
          { x: 46, y: 53, text: spooveCopy('Pin the meeting point.', 'Zaznacz miejsce zbiórki.') },
          { x: 78, y: 77, darkTarget: true, text: spooveCopy('Set the skill level.', 'Określ poziom zaawansowania.') },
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
        spooveDemo('messages', 'chats', 'Opening a chat, sending a message, recording a voice note and reacting to a reply', 'Otwieranie czatu, wysyłanie wiadomości, nagranie głosowe i reakcja na odpowiedź'),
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
        spooveDemo('account', 'profile', 'From profile to settings', 'Z profilu do ustawień'),
      ],
      guide: {
        ...spooveScreen('profile', 'My profile', 'Mój profil'),
        points: [
          { x: 89, y: 11, text: spooveCopy('Open settings.', 'Otwórz ustawienia.') },
          { x: 14, y: 75, text: spooveCopy('View profile photos.', 'Zobacz zdjęcia na profilu.') },
          { x: 87, y: 85, darkTarget: true, text: spooveCopy('Edit your profile.', 'Edytuj profil.') },
        ],
      },
    }, {
      title: spooveCopy('Edit your profile', 'Edycja profilu'),
      guide: {
        ...spooveScreen('edit-photos', 'Profile completion and photo editor', 'Kompletność profilu i edycja zdjęć'),
        points: [
          { x: 9, y: 12, text: spooveCopy('Back to your profile.', 'Wróć do profilu.') },
          { x: 89, y: 12, text: spooveCopy('Save your changes.', 'Zapisz zmiany.') },
          { x: 17, y: 22, text: spooveCopy('Check what’s missing from your profile.', 'Sprawdź, czego brakuje w profilu.') },
          { x: 82, y: 47, darkTarget: true, text: spooveCopy('Drag photos to reorder them. The first is your cover.', 'Przeciągaj zdjęcia, żeby zmienić kolejność. Pierwsze jest zdjęciem głównym.') },
          { x: 20, y: 70, text: spooveCopy('Add a photo in an empty slot.', 'Dodaj zdjęcie w wolnym miejscu.') },
        ],
      },
    }, {
      title: spooveCopy('Training and bio', 'Trening i opis'),
      guide: {
        ...spooveScreen('edit-details', 'Profile details, training preferences and bio', 'Dane profilu, preferencje treningowe i opis'),
        points: [
          { x: 7, y: 30, text: spooveCopy('Name, birth date and gender are read-only.', 'Imię, data urodzenia i płeć są tylko do odczytu.') },
          { x: 88, y: 49.7, text: spooveCopy('Choose what you’re looking for.', 'Wybierz, jakiej znajomości szukasz.') },
          { x: 7, y: 61.2, text: spooveCopy('Pick your main sport.', 'Wybierz główną dyscyplinę.') },
          { x: 91, y: 68, text: spooveCopy('Set your level, weekly frequency and time of day.', 'Ustaw poziom, liczbę treningów w tygodniu i porę dnia.') },
          { x: 7, y: 74.6, text: spooveCopy('Add other sports you enjoy.', 'Dodaj inne dyscypliny.') },
          { x: 89, y: 91, text: spooveCopy('Write a short bio of up to 220 characters.', 'Napisz o sobie w maksymalnie 220 znakach.') },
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
          { x: 10, y: 59, text: spooveCopy('Choose a topic and contact support.', 'Wybierz temat i napisz do pomocy technicznej.') },
          { x: 90, y: 67, text: spooveCopy('Read the terms and privacy policy.', 'Otwórz regulamin i politykę prywatności.') },
          { x: 85, y: 80, text: spooveCopy('Sign out on this device.', 'Wyloguj się na tym urządzeniu.') },
          { x: 87, y: 89.5, text: spooveCopy('See Elite benefits and pricing.', 'Sprawdź korzyści i ceny Elite.') },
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
      spooveDemo('subscription', 'paymonthly', 'Opening a hidden like and comparing Elite billing periods', 'Otwarcie ukrytego polubienia i porównanie okresów subskrypcji Elite'),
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
    id: 'api-testing',
    title: spooveCopy('API testing', 'Testowanie API'),
    paragraphs: [
      spooveCopy(
        'I use a local React app built with Vite to test the Supabase backend. For example, I can request an email code, verify it and inspect the request and response at each step.',
        'Backend w Supabase testuję w lokalnej aplikacji napisanej w React i uruchamianej przez Vite. Mogę na przykład poprosić o kod logowania, zweryfikować go i na każdym etapie sprawdzić żądanie oraz odpowiedź serwera.',
      ),
      spooveCopy(
        'I can repeat the same requests in Postman. A Deno script checks the Postman collection against the OpenAPI specifications for the client and service APIs.',
        'Te same żądania mogę powtórzyć w Postmanie. Skrypt w Deno sprawdza zgodność kolekcji Postmana ze specyfikacjami OpenAPI dla aplikacji i usług serwerowych.',
      ),
    ],
    photos: [
      spooveScreen('reference', 'Local API test panel', 'Lokalny panel do testowania API'),
      spooveScreen('reference-session', 'API panel after sign-in · Simulated local session and responses', 'Panel API po zalogowaniu · Symulowana sesja lokalna i odpowiedzi serwera'),
    ],
  }, {
    id: 'website',
    title: spooveCopy('Website', 'Strona internetowa'),
    paragraphs: [spooveCopy(
      'The Spoove website is currently on staging. As you scroll, the phone shows how a profile visit can lead to a conversation and a plan to train together.',
      'Strona Spoove działa obecnie na stagingu. Podczas przewijania na ekranie telefonu widać, jak od wizyty na profilu można przejść do rozmowy i umówić się na wspólny trening.',
    )],
    media: [{
      src: spooveCopy('projects/spoove/spoove-tour.webp', 'projects/spoove/spoove-tour-pl.webp'),
      video: spooveCopy('projects/spoove/spoove-tour.mp4', 'projects/spoove/spoove-tour-pl.mp4'),
      width: 1280, height: 800,
      alt: spooveCopy('Scrolling through profiles, likes, chat and activities on the Spoove website.', 'Przewijanie strony Spoove przez prezentacje profili, polubień, czatu i aktywności.'),
    }],
    sources: [spooveStaging],
  }],
};
