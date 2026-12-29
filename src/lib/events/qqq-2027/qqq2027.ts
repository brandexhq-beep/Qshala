export const QQQ_CONFIG = {
  pageTitle: 'QShala Quriosity Quiz 2027 | Inter-School Quiz in Bengaluru | Grades 4 to 9',
  description:
    "Bengaluru's inter-school quiz is back for its second edition. Saturday, 23 January 2027 at NIMHANS Convention Centre, Bengaluru. Open to students in Grades 4 to 9.",
  eventStartISO: '2027-01-23T09:00:00+05:30',
  eventEndISO: '2027-01-23T15:00:00+05:30',
  regCloseISO: '2027-01-18T23:59:59+05:30',
  earlyBirdCloseISO: '2027-01-10T23:59:59+05:30',
  earlyBirdFee: '₹999',
  earlyBirdLabel: 'Early Bird',
  earlyBirdClosedLabel: 'Early Bird Closed',
  quizmasterCloseDate: '18 January 2027',
  eventDateLabel: 'Saturday, 23 January 2027',
  venueLabel: 'NIMHANS Convention Centre, Bengaluru',
  fee: '₹1,200',
  closedMessage:
    'Registrations are closed. Thank you to every team that signed up. See you at the QQQ 2027!',
  email: 'qshala-events@walnuts.co.in',
  phoneDisplay: '+91 99000 30613',
  phoneHref: '+919900030613',
  youtubeShortId: 'dNc3HHSCCPk',
  youtubeShortUrl: 'https://youtube.com/shorts/dNc3HHSCCPk?si=il1wYsHSbog0Qwhg',
  watchVideos: [
    {
      id: 'dNc3HHSCCPk',
      url: 'https://youtube.com/shorts/dNc3HHSCCPk?si=il1wYsHSbog0Qwhg',
      title: 'QShala Quriosity Quiz Short 1',
      aspect: 'portrait' as const,
    },
    {
      id: 'cr7SS5VUk8U',
      url: 'https://youtube.com/shorts/cr7SS5VUk8U?si=yegYpD4835oXAIBp',
      title: 'QShala Quriosity Quiz Short 2',
      aspect: 'portrait' as const,
    },
    {
      id: 'OWDJ_mroi9I',
      url: 'https://youtube.com/shorts/OWDJ_mroi9I?si=MILj0uCzw4g1mTsZ',
      title: 'QShala Quriosity Quiz Short 3',
      aspect: 'portrait' as const,
    },
    {
      id: 'V8EMzInlluo',
      url: 'https://youtube.com/shorts/V8EMzInlluo?si=BdjKIewnPj8SD3aB',
      title: 'QShala Quriosity Quiz Short 4',
      aspect: 'portrait' as const,
    },
  ],
  youtubeChannelUrl: 'https://www.youtube.com/@QShalaKids',
  // Official asset paths copied verbatim from Assets Qshala/
  assets: {
    logo: '/images/qqq-2027/logo/qshala-logo-primary.svg',
    qqqLogo: '/images/qqq-2027/qqq-logo/qqq-2-logo-1.svg',
    favicon32: '/favicon-32.png',
    favicon64: '/favicon-64.png',
    qtHero: '/images/qqq-2027/qt/qt-idea.svg',
    qtPeek: '/images/qqq-2027/qt/qt-peeking.svg',
    qtPeek2: '/images/qqq-2027/qt/qt-peek-2.svg',
    qtQuizmaster: '/images/qqq-2027/qt/qt-quizzing.svg',
    qtTrophy: '/images/qqq-2027/qt/qt-trophy.svg',
    qtSherlock: '/images/qqq-2027/qt/qt-sherlock.svg',
    qtPuzzle: '/images/qqq-2027/qt/qt-puzzle.svg',
    qtAnnounce: '/images/qqq-2027/qt/qt-announce.svg',
    qtHappy: '/images/qqq-2027/qt/qt-happy.svg',
    pensionBoxLogo: '/images/qqq-2027/partners/pensionbox.png',
    bookosmiaLogo: '/images/qqq-2027/partners/bookosmia.png',
  },
  // Live registration & submission endpoints from QQQ 2027 spec
  registrationUrl:
    'https://forms.qshala.com/walnutsknowledgesolutions/form/QShalaQuriosityQuiz20Registrations/formperma/Z2JSsAxK9zCqc4VjCyWPDYLXMNhNek4sTwb54pfQa_o',
  quizmasterFormUrl: 'https://forms.gle/aLcnFPHTDCDqQ1xW7',
  qshotsUrl: 'https://qshots.in/',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'guest-quizmaster', label: 'Guest Quizmaster', href: '#guest-quizmaster' },
  { id: 'prizes', label: 'Prizes', href: '#prizes' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
] as const;

export interface SampleClue {
  question: string;
  options: readonly [string, string, string];
  correctIndex: number;
  explanation: string;
}

export const SAMPLE_CLUES: readonly SampleClue[] = [
  {
    question:
      '“We compete fiercely on service, but we share the same complex ecosystem, the same weather systems, and the same fundamental challenge of moving millions of people. We are rivals in business, but we are partners in the mission of global connectivity.” This unity message was shared by Jayaraj Shanmugam, head of Global Operations, amid a major crisis faced by their rival company in December 2025. Which company does Shanmugam belong to?',
    options: ['IndiGo', 'Air India', 'SpiceJet'],
    correctIndex: 1,
    explanation:
      'Jayaraj Shanmugam, Air India’s Head of Global Operations, shared this unity message during IndiGo’s December 2025 operational crisis.',
  },
  {
    question:
      'The song “Mayabini Ratir Bhut Kut”, meaning “Magical Night Heart,” regained prominence through tribute reels dedicated to the Northeast Indian singer Zubeen Garg. Inspired by the song, an elephant calf born in October 2025 was named ‘Mayabini’. Which wildlife sanctuary is this?',
    options: ['Kaziranga National Park', 'Manas National Park', 'Jim Corbett National Park'],
    correctIndex: 0,
    explanation:
      'The elephant calf ‘Mayabini’ was born at Kaziranga National Park in Assam in October 2025.',
  },
  {
    question:
      'Danube Properties, a Dubai-based real estate developer, announced a 55-storey commercial tower — the first in the world to be named after an actor — featuring a statue at the entrance showing the star in his iconic, arms-wide pose. Which Bollywood icon is this tower named after?',
    options: ['Salman Khan', 'Amitabh Bachchan', 'Shah Rukh Khan'],
    correctIndex: 2,
    explanation:
      'Shahrukhz by Danube in Dubai honours Shah Rukh Khan, complete with a statue of his signature arms-wide pose.',
  },
  {
    question:
      'An ancient gemstone weight unit is named after carob tree seeds, historically used as counterweights due to their uniform mass. A homophone from the same root later came to describe gold purity instead of weight. What is this gemstone weight unit?',
    options: ['Ratti', 'Carat (C-A-R-A-T)', 'Tola'],
    correctIndex: 1,
    explanation:
      'Carat comes from the Greek “keration” (carob seed), while its homophone “karat” measures gold purity.',
  },
  {
    question:
      'Poltchageist is a Grass/Ghost-type Pokémon from Kitakami whose body is made entirely of a finely ground powder. Inspired by a traditional Japanese ritual, local folklore says it was born from the regrets of a master who died before perfecting it. What powdered substance forms Poltchageist’s body?',
    options: ['Matcha', 'Hojicha', 'Sencha'],
    correctIndex: 0,
    explanation:
      'Poltchageist resembles a tea caddy and is made of finely ground matcha powder used in Japanese tea ceremonies.',
  },
  {
    question:
      'This Indian women’s team won its first-ever bronze medal at the 2025 IIHF Women’s Asia Cup held in the UAE. Their training began in the mountainous regions of Ladakh and the Spiti Valley. Which team sport — also the winter national game of Canada — are we referring to?',
    options: ['Curling', 'Ice Hockey', 'Bandy'],
    correctIndex: 1,
    explanation:
      'India’s women’s ice hockey team trained on frozen ponds in Ladakh and Spiti before winning historic bronze at the 2025 IIHF Asia Cup.',
  },
  {
    question:
      'In a city that never sleeps, Mumbai, this brand made everyone look up — and slow down — with a powerful reminder to have a ______. Which brand?',
    options: ['Snickers', 'KitKat', 'Munch'],
    correctIndex: 1,
    explanation:
      'KitKat’s famous tagline “Have a break, have a KitKat” inspired its pause-and-look-up billboard campaign in Mumbai.',
  },
  {
    question:
      'On January 21st, Earth recorded its largest and most powerful solar storm in 23 years after an X-class solar flare, bringing displays of a phenomenon across California, Greenland, Austria, Germany, and beyond. Named after the Roman goddess of dawn, what are these called?',
    options: ['Solar flares', 'Auroras', 'Meteor showers'],
    correctIndex: 1,
    explanation:
      'Auroras (Aurora Borealis and Australis) are named after Aurora, the Roman goddess of dawn.',
  },
  {
    question:
      'On January 5, 2026, Defence Minister Rajnath Singh commissioned Indian Coast Guard Ship (ICGS) Samudra Pratap in Kochi — India’s first indigenously designed vessel of its kind. Not just built to patrol borders, what purpose was this ship created for?',
    options: ['Deep-sea exploration', 'Marine pollution control', 'Coastal surveillance'],
    correctIndex: 1,
    explanation:
      'ICGS Samudra Pratap is India’s first indigenously built Pollution Control Vessel (PCV) for marine pollution response.',
  },
];

export const QT_COMPANION_STATES = [
  { id: 'home', qt: '/images/qqq-2027/qt/qt-idea.svg', text: 'Ready to test your curiosity?' },
  { id: 'about', qt: '/images/qqq-2027/qt/qt-sherlock.svg', text: 'No syllabus — just work out the clues!' },
  { id: 'how-it-works', qt: '/images/qqq-2027/qt/qt-puzzle.svg', text: 'Team up with 2 friends from your school!' },
  { id: 'guest-quizmaster', qt: '/images/qqq-2027/qt/qt-announce.svg', text: 'Got a “wait, what?!” question? Send it in!' },
  { id: 'prizes', qt: '/images/qqq-2027/qt/qt-trophy.svg', text: '₹2 lakh in prizes up for grabs!' },
  { id: 'register', qt: '/images/qqq-2027/qt/qt-happy.svg', text: 'Early bird closes 10 Jan · Reg closes 18 Jan!' },
  { id: 'faq', qt: '/images/qqq-2027/qt/qt-peek-2.svg', text: 'Got questions? I’ve got answers!' },
] as const;

export const TRIVIA_FACTS = [
  '“There are more trees on Earth than stars in the Milky Way galaxy.”',
  '“Octopuses have three hearts, and two of them stop beating when they swim.”',
  '“Bananas are botanically berries, while strawberries actually aren’t.”',
  '“A day on Venus is longer than a full year on Venus.”',
  '“Honey never spoils — archaeologists have found 3,000-year-old honey that’s still edible.”',
  '“The QShala Quriosity Quiz rewards working out clues, not memorising facts.”',
] as const;

export const ABOUT_POINTS = [
  {
    color: 'sky',
    title: 'An inter-school quiz for Bengaluru',
    text: 'Students compete in teams of three from the same school in two categories: Junior (Grades 4–6) and Senior (Grades 7–9).',
  },
  {
    color: 'gold',
    title: 'A full day at NIMHANS',
    text: 'Live prelims, an answer discussion, and an on-stage final for each category, all between 9 AM and 3 PM.',
  },
  {
    color: 'green',
    title: 'Questions you can work out',
    text: 'No syllabus and nothing to memorise. The questions cover general knowledge and current affairs, and reward qurious minds who like a challenge.',
  },
] as const;

export const TEAM_PERKS = [
  'Prep material for your category, including the QMAGIC method and practice questions',
  'Access to the QQQ 2027 WhatsApp community, with puzzles, polls and updates every other day',
  'A chance to enter the Guest Quizmaster Challenge',
  'Goodies for every participant',
  'A full day of live quizzing, activities and stalls at NIMHANS Convention Centre',
] as const;

export const PRIZES = [
  { icon: 'cash', text: '₹1 lakh in cash prizes for the winning teams', spanFull: true },
  { icon: 'star', text: 'Guest Quizmaster Challenge prizes' },
  { icon: 'gift', text: 'Goodies for all' },
  { icon: 'audience', text: 'Audience prizes' },
  { icon: 'stalls', text: 'Activity and merch stalls' },
] as const;

export const PARTNERS = [
  {
    name: 'PensionBox',
    role: 'Prize Partner',
    logo: QQQ_CONFIG.assets.pensionBoxLogo,
  },
  {
    name: 'Bookosmia',
    role: 'Book Partner',
    logo: QQQ_CONFIG.assets.bookosmiaLogo,
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
  category: 'teams' | 'quiz-day' | 'registration';
  actionHref?: string;
  actionLabel?: string;
  inlineLinkLabel?: string;
  inlineLinkHref?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Who can take part?',
    category: 'teams',
    answer:
      'Students in Grades 4 to 9 from any school, in teams of three. Junior is Grades 4 to 6, and Senior is Grades 7 to 9.',
  },
  {
    question: 'Can students from different schools form a team?',
    category: 'teams',
    answer: 'No. All three members must be from the same school and the same category.',
  },
  {
    question: 'Can a student register alone?',
    category: 'teams',
    answer: 'No. Students register as a team of three.',
  },
  {
    question: 'How many teams can a school send?',
    category: 'teams',
    answer: 'As many as it likes.',
  },
  {
    question: 'Who registers: the school or the parents?',
    category: 'registration',
    answer:
      'Either. Schools can register teams directly, or forward the link to parents to register their child’s team.',
  },
  {
    question: 'What do the questions cover?',
    category: 'quiz-day',
    answer:
      'General knowledge and current affairs: science, history, geography, sports, brands, books, art, nature and the news.',
  },
  {
    question: 'How should we prepare?',
    category: 'quiz-day',
    answer:
      ' and quiz online daily. Work through the prep material shared with registered teams, join the WhatsApp community for puzzles every other day, and watch the videos on the QShala Kids YouTube channel.',
    inlineLinkLabel: 'Sign up for QShots',
    inlineLinkHref: 'https://qshots.in/',
  },
  {
    question: 'What happens on the day?',
    category: 'quiz-day',
    answer:
      'Live prelims on screen, an answer discussion, then an on-stage final for the top teams in each category, followed by prize distribution.',
  },
  {
    question: 'What is the Guest Quizmaster Challenge?',
    category: 'quiz-day',
    answer:
      'Students in Grades 4 to 9 can send in their own quiz question by 18 January 2027. The best ones are asked at the quiz and credited to the students who set them, and each of those students wins a special prize.',
    actionHref: 'https://forms.gle/aLcnFPHTDCDqQ1xW7',
    actionLabel: 'Submit a question',
  },
  {
    question: 'Can parents attend?',
    category: 'quiz-day',
    answer: 'Yes, parents are welcome. There’s an audience round with its own prizes.',
  },
  {
    question: 'What is the fee?',
    category: 'registration',
    answer: '₹999 per team (Early Bird) · ₹1,200 per team (Regular).',
  },
  {
    question: 'When do registrations close?',
    category: 'registration',
    answer: 'Early bird closes on 10 January 2027. Registrations close on 18 January 2027.',
  },
];

export const SOCIAL_LINKS = [
  { label: 'YouTube', href: 'https://www.youtube.com/@QShalaKids' },
  { label: 'Instagram', href: 'https://www.instagram.com/qshala/' },
  { label: 'Facebook', href: 'https://www.facebook.com/QShala/' },
  { label: 'X', href: 'https://x.com/qshala' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/qshala/' },
] as const;
