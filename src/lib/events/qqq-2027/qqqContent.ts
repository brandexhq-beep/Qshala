import {
  ABOUT_POINTS,
  FAQ_ITEMS,
  NAV_ITEMS,
  PARTNERS,
  PRIZES,
  QQQ_CONFIG,
  SAMPLE_CLUES,
  SOCIAL_LINKS,
  TEAM_PERKS,
  TRIVIA_FACTS,
} from './qqq2027';
import { QQQ_LANDING_PAGE_QUERY, SITE_SETTINGS_QUERY } from './queries';
import { isSanityConfigured, sanityClient } from '../../sanity/client';
import type { QQQLandingPageData, QQQResolvedContent, SiteSettingsData } from './types';

const FALLBACK_SETTINGS: SiteSettingsData = {
  siteName: 'QShala',
  pageTitle: QQQ_CONFIG.pageTitle,
  description: QQQ_CONFIG.description,
  registrationUrl: QQQ_CONFIG.registrationUrl,
  regCloseISO: QQQ_CONFIG.regCloseISO,
  closedMessage: QQQ_CONFIG.closedMessage,
  email: QQQ_CONFIG.email,
  phoneDisplay: QQQ_CONFIG.phoneDisplay,
  phoneHref: QQQ_CONFIG.phoneHref,
  navItems: [...NAV_ITEMS],
  socialLinks: [...SOCIAL_LINKS],
  legalLinks: [
    { label: 'Terms & Conditions', href: 'https://qshala.com/terms-and-conditions' },
    { label: 'Privacy Policy', href: 'https://qshala.com/privacy-policy' },
  ],
  footerRightsText: '© 2027 QShala, Walnut Knowledge Solutions',
};

const FALLBACK_PAGE: QQQLandingPageData = {
  heroSubtitle: 'Bengaluru’s inter-school quiz is back for its second edition.',
  eventDateLabel: QQQ_CONFIG.eventDateLabel,
  venueLabel: QQQ_CONFIG.venueLabel,
  eventStartISO: QQQ_CONFIG.eventStartISO,
  eventEndISO: QQQ_CONFIG.eventEndISO,
  gradeRangeLabel: 'Grades 4 to 9',
  heroPillars: ['Quriosity', 'Quick Thinking', 'Team Work'],
  heroPrimaryCta: 'Register Now',
  heroSecondaryCta: 'How It Works',

  countdownHeading: 'The quiz begins in',
  countdownStatusLabel: 'Early bird closes 10 Jan · Registrations close 18 January 2027.',

  participationSchoolsCount: 29,
  participationTeamsCount: 116,
  participationStudentsCount: 348,
  participationAsOfLabel: 'As of 28 December 2026',
  schoolLogosHeading: 'Participating Schools',
  schoolLogos: [],

  aboutHeading: 'What is the QShala Quriosity Quiz?',
  aboutSubtitle: 'Live quizzing for curious students who love working out clues together.',
  aboutPoints: [...ABOUT_POINTS],

  clueStageHeading: 'Try a Question with QT',
  clueStageDesc: 'No memorising facts—just use logic, curiosity, and teamwork to crack each question.',
  sampleClues: SAMPLE_CLUES.map((c) => ({
    question: c.question,
    options: [...c.options] as [string, string, string],
    correctIndex: c.correctIndex,
    explanation: c.explanation,
  })),
  triviaFacts: [...TRIVIA_FACTS],

  howItWorksHeading: 'How it works',
  step1Title: 'Form your team',
  step1Desc: 'Three students from the same school and the same category:',
  juniorLabel: 'Junior',
  juniorGrades: 'Grades 4 to 6',
  seniorLabel: 'Senior',
  seniorGrades: 'Grades 7 to 9',
  step2Title: 'Register',
  step2Desc:
    'Schools can register teams, or parents can register their child’s team directly. There’s no limit on teams per school.',
  step3Title: 'Prepare',
  step3LinkLabel: 'Sign up for QShots',
  step3LinkHref: QQQ_CONFIG.qshotsUrl,
  step3DescAfterLink:
    'and quiz online daily. Use the prep material shared with registered teams, join the community for puzzles every other day, and watch the videos on the',
  step3YoutubeLabel: 'QShala Kids YouTube channel',
  step3YoutubeHref: 'https://www.youtube.com/@QShalaKids',
  step4Title: 'Quiz day',
  step4Bullets: [
    'Live prelims on screen',
    'An answer discussion, so every team learns how to crack each question',
    'An on-stage final for the top teams in each category',
    'Prize distribution',
  ],
  whyWorthItLabel: 'Why it’s worth it:',
  whyWorthItText:
    'students practise thinking on their feet, working as a team, and making sense of the world around them, all in one fun day.',

  prepareHeading: 'How to Prepare',
  prepareSampleQuizNote:
    'Emailed post-registration to give participants a glimpse of the question style and format.',
  prepareYoutubeNote: 'Watch quiz rounds and tips anytime on',
  prepareOffers: [
    {
      tag: 'Offer 1 · Team Membership',
      price: '₹299',
      priceUnit: 'for all 3 members',
      bullets: [
        'Daily practice for the entire team (5 fresh questions/day)',
        'Prepare and practise for the Grand Finale',
        'Valid from registration until 23rd January 2027 (Finale Day)',
      ],
      ctaLabel: 'Get Team Membership',
      ctaUrl: 'https://rzp.io/rzp/QQLJANQQQ',
      variant: 'gold',
    },
    {
      tag: 'Offer 2 · Individual Membership',
      price: '₹299',
      priceUnit: 'for 3 months',
      bullets: [
        'Daily access to 5 fresh quiz questions',
        'Build knowledge and keep quizzing beyond the Finale',
        'Valid from registration until 30th March 2027',
      ],
      ctaLabel: 'Get Individual Membership',
      ctaUrl: 'https://rzp.io/rzp/Individual299',
      variant: 'sky',
    },
  ],

  onDayHeading: 'What’s Happening on the Day',
  onDayNote:
    'We’ll share the detailed schedule directly with registered participants closer to the event, as timings may change. Here’s a look at the Special Prizes & Challenges waiting for you:',
  onDayChallenges: [
    {
      num: '01',
      title: 'Quizmaster Challenge',
      desc: 'Got a question of your own? Submit your original quiz questions through our Google Form. The top five students in each category (Junior and Senior) win prizes, and their questions could feature in the quiz!',
    },
    {
      num: '02',
      title: 'Critical Thinking Pro',
      desc: 'Put your problem-solving skills to the test in a treasure hunt across the venue. Scan QR codes, solve progressive challenges and submit your answers. The fastest participants in each category win prizes!',
    },
    {
      num: '03',
      title: 'Spot the QT',
      desc: 'QT is hiding around the venue! Find the correct QT avatars, mark their locations on your flyer and drop it into the designated box. One lucky winner from each category will take home a prize!',
    },
    {
      num: '04',
      title: 'Audience Play Along',
      desc: 'Not on stage? You can still play! Senior category audience members can join a live Kahoot version of an on-stage quiz round. The highest scorer wins a prize!',
    },
    {
      num: '05',
      title: 'Quiz Experience Zone',
      desc: 'Take a break and put your Quriosity to the test! Join quick five-question quiz rounds in teams of two to four. The highest scorer in each round wins goodies!',
    },
  ],

  quizmasterHeading: 'The Guest Quizmaster Challenge',
  quizmasterLead: 'For once, the students ask the questions.',
  quizmasterDesc:
    'Send us your trickiest, quirkiest, most “wait, what?!” quiz question. The best ones will be asked at the QShala Quriosity Quiz 2027 and credited to the students who set them, and each of those students wins a special prize.',
  quizmasterBullets: [
    'Open to students in Grades 4 to 9',
    'One question per student',
    'Type it in, or upload a PPT, PDF or Word file',
    `Last date to submit: ${QQQ_CONFIG.quizmasterCloseDate}`,
  ],
  quizmasterCloseDate: QQQ_CONFIG.quizmasterCloseDate,
  quizmasterCtaLabel: 'Submit your question',
  quizmasterFormUrl: QQQ_CONFIG.quizmasterFormUrl,
  quizmasterVisualNote:
    'Best questions are asked on stage at NIMHANS, credited to the student, and win a special prize.',

  quizMastersHeading: 'Meet the Quiz Masters',
  quizMastersSubtitle: 'Lawyers by training. Quizzers at heart.',
  quizMasters: [
    {
      name: 'Sachin Ravi',
      role: 'Co-Founder & Quiz Master',
      badge: 'Co-Founder',
      bio: 'Sachin won a surprise school quiz at ten and never looked back, collecting national and international quiz titles along the way. Today he brings that first thrill of a good question to students, teams and communities across India.',
      photo: '/assets/team/sachin-ravi.webp',
      blogButtonLabel: 'Read More',
      blogUrl: '/blog',
    },
    {
      name: 'Raghav Chakravarthy',
      role: 'Co-Founder & Quiz Master',
      badge: 'Co-Founder',
      bio: "Raghav's love of learning began at the dinner table, in conversations with his father on everything from current affairs to technology. It led him to quizzing, and to writing Ready for the Law Challenge.",
      photo: '/assets/team/raghav-chakravarthy.webp',
      blogButtonLabel: 'Read More',
      blogUrl: '/blog',
    },
  ],

  perksHeading: 'What every team gets',
  teamPerks: [...TEAM_PERKS],
  prizesHeading: 'Prizes worth ₹2 lakh',
  prizes: [...PRIZES],

  partnersHeading: 'Partners',
  partners: PARTNERS.map((p) => ({
    name: p.name,
    role: p.role,
    logo: p.logo,
    logoAlt: `${p.name} logo`,
  })),

  registerHeading: 'Registration',
  earlyBirdFee: QQQ_CONFIG.earlyBirdFee,
  earlyBirdLabel: QQQ_CONFIG.earlyBirdLabel,
  earlyBirdClosedLabel: QQQ_CONFIG.earlyBirdClosedLabel,
  earlyBirdCloseISO: QQQ_CONFIG.earlyBirdCloseISO,
  fee: QQQ_CONFIG.fee,
  regularLabel: 'Regular',
  feeUnitLabel: 'per team (3 students)',
  registerCloseNote: 'Early bird closes 10 Jan · Registrations close 18 January 2027.',
  registerIncludesNote:
    'Includes entry for all three students to the quiz day, prep material, community access and goodies.',
  registerCtaLabel: 'Register Now',
  schoolsHeading: 'For schools and educators',
  schoolsLead: 'Bring your students to the QShala Quriosity Quiz',
  schoolsCopy:
    'Schools can register as many teams as they like in both categories. If you’d like to register several teams or coordinate on your students’ behalf, write to us.',

  watchHeading: 'Watch QShala in action',
  watchDesc:
    'Get a feel for the pace, energy, and teamwork of a live QShala quiz day—and see how teams work out clues together on stage.',
  watchBullets: [
    'Live prelims & answer discussion',
    'On-stage finals for Junior & Senior',
    'More quiz prep on QShala Kids YouTube',
  ],
  youtubeShortId: QQQ_CONFIG.youtubeShortId,
  youtubeShortUrl: QQQ_CONFIG.youtubeShortUrl,
  watchVideos: QQQ_CONFIG.watchVideos.map((v) => ({ ...v })),
  watchCtaLabel: 'Watch on YouTube',
  watchCtaUrl: QQQ_CONFIG.youtubeChannelUrl,

  highlightsHeading: 'Highlights from the Previous Edition',
  highlightsSubtitle: 'A glimpse of the live quiz energy, teamwork, and excitement at NIMHANS.',
  previousHighlights: [],

  testimonialsHeading: 'What Participants & Parents Said',
  testimonials: [
    {
      quote: 'The energy and the atmosphere here and the arrangements also, superb.',
      attribution: 'Parent',
    },
    {
      quote: 'We have attended quizzes before, but never this fun!',
      attribution: 'Student',
    },
    {
      quote:
        'In usual situations, I would have dropped and gone back, but I give it to the QShala team for keeping the parents engaged throughout. Even the audience quiz was wonderful.',
      attribution: 'Parent',
    },
    {
      quote:
        'They didn’t make us feel like this was a test. It was interactive, we could think, we could work with our team members. It was really great!',
      attribution: 'Student',
    },
  ],

  faqHeading: 'Frequently Asked Questions',
  faqLead: 'Everything students, parents, and schools need to know about QQQ 2027.',
  faqHelperTitle: 'Still have a question?',
  faqItems: FAQ_ITEMS.map((item) => ({ ...item })),
};

function mergeNonEmpty<T extends Record<string, any>>(base: T, incoming: Partial<T> | null | undefined): T {
  if (!incoming) return base;
  const merged = { ...base };
  for (const key of Object.keys(incoming) as Array<keyof T>) {
    const val = incoming[key];
    if (val !== null && val !== undefined && (!Array.isArray(val) || val.length > 0)) {
      merged[key] = val as T[keyof T];
    }
  }
  return merged;
}

/**
 * Fetches published Sanity content when configured, falling back cleanly
 * to the verified static baseline so builds never fail before CMS setup.
 */
export async function getQQQContent(): Promise<QQQResolvedContent> {
  if (!isSanityConfigured() || !sanityClient) {
    return {
      source: 'static-fallback',
      settings: FALLBACK_SETTINGS,
      page: FALLBACK_PAGE,
    };
  }

  try {
    const rawPage = await sanityClient.fetch<Record<string, any> | null>(QQQ_LANDING_PAGE_QUERY);
    if (!rawPage) {
      return {
        source: 'static-fallback',
        settings: FALLBACK_SETTINGS,
        page: FALLBACK_PAGE,
      };
    }

    const pageSettingsOverrides: Partial<SiteSettingsData> = {};
    if (typeof rawPage.registrationUrl === 'string' && rawPage.registrationUrl.trim()) {
      pageSettingsOverrides.registrationUrl = rawPage.registrationUrl.trim();
    }
    if (typeof rawPage.regCloseISO === 'string' && rawPage.regCloseISO.trim()) {
      pageSettingsOverrides.regCloseISO = rawPage.regCloseISO.trim();
    }
    if (typeof rawPage.closedMessage === 'string' && rawPage.closedMessage.trim()) {
      pageSettingsOverrides.closedMessage = rawPage.closedMessage.trim();
    }

    return {
      source: 'sanity',
      settings: mergeNonEmpty(FALLBACK_SETTINGS, pageSettingsOverrides),
      page: mergeNonEmpty(FALLBACK_PAGE, rawPage as Partial<QQQLandingPageData>),
    };
  } catch (err) {
    console.warn('[sanity] Falling back to static QQQ content:', err);
    return {
      source: 'static-fallback',
      settings: FALLBACK_SETTINGS,
      page: FALLBACK_PAGE,
    };
  }
}
