export interface SanityImageAsset {
  _type?: 'image';
  asset?: {
    _ref?: string;
    _type?: 'reference';
    url?: string;
  };
  alt?: string;
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
}

export interface NavItemData {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkData {
  label: string;
  href: string;
}

export interface LegalLinkData {
  label: string;
  href: string;
}

export interface SiteSettingsData {
  siteName: string;
  pageTitle: string;
  description: string;
  ogImage?: SanityImageAsset;
  registrationUrl: string;
  regCloseISO: string;
  closedMessage: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  navItems: NavItemData[];
  socialLinks: SocialLinkData[];
  legalLinks: LegalLinkData[];
  footerRightsText: string;
}

export interface AboutPointData {
  color: 'sky' | 'gold' | 'green';
  title: string;
  text: string;
}

export interface SampleClueData {
  question: string;
  options: [string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface PrizeItemData {
  icon: 'cash' | 'star' | 'gift' | 'audience' | 'stalls';
  text: string;
  spanFull?: boolean;
}

export interface PartnerData {
  _id?: string;
  name: string;
  role: string;
  logo?: SanityImageAsset | string;
  logoAlt?: string;
  websiteUrl?: string;
}

export interface FaqItemData {
  _id?: string;
  question: string;
  answer: string;
  category: 'teams' | 'quiz-day' | 'registration';
  inlineLinkLabel?: string;
  inlineLinkHref?: string;
  actionLabel?: string;
  actionHref?: string;
}

export interface WatchVideoData {
  id: string;
  url: string;
  title: string;
  aspect?: 'portrait' | 'landscape';
}

export interface PrepareOfferData {
  tag: string;
  price: string;
  priceUnit: string;
  bullets: string[];
  ctaLabel: string;
  ctaUrl: string;
  variant: 'gold' | 'sky';
}

export interface OnDayChallengeData {
  num: string;
  title: string;
  desc: string;
}

export interface SchoolLogoData {
  name: string;
  logo?: SanityImageAsset | string;
  logoAlt?: string;
}

export interface HighlightPhotoData {
  image?: SanityImageAsset | string;
  alt?: string;
  caption?: string;
}

export interface TestimonialData {
  quote: string;
  attribution: string;
}

export interface QuizMasterData {
  name: string;
  role?: string;
  badge?: string;
  bio: string;
  photo?: SanityImageAsset | string;
  blogButtonLabel?: string;
  blogUrl?: string;
}

export interface QQQLandingPageData {
  heroSubtitle: string;
  eventDateLabel: string;
  venueLabel: string;
  eventStartISO: string;
  eventEndISO: string;
  gradeRangeLabel: string;
  heroPillars: string[];
  heroPrimaryCta: string;
  heroSecondaryCta: string;

  countdownHeading: string;
  countdownStatusLabel: string;

  participationSchoolsCount: number;
  participationTeamsCount: number;
  participationStudentsCount: number;
  participationAsOfLabel: string;
  schoolLogosHeading: string;
  schoolLogos: SchoolLogoData[];

  aboutHeading: string;
  aboutSubtitle: string;
  aboutPoints: AboutPointData[];

  clueStageHeading: string;
  clueStageDesc: string;
  sampleClues: SampleClueData[];
  triviaFacts: string[];

  howItWorksHeading: string;
  step1Title: string;
  step1Desc: string;
  juniorLabel: string;
  juniorGrades: string;
  seniorLabel: string;
  seniorGrades: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3LinkLabel: string;
  step3LinkHref: string;
  step3DescAfterLink: string;
  step3YoutubeLabel: string;
  step3YoutubeHref: string;
  step4Title: string;
  step4Bullets: string[];
  whyWorthItLabel: string;
  whyWorthItText: string;

  prepareHeading: string;
  prepareSampleQuizNote: string;
  prepareYoutubeNote: string;
  prepareOffers: PrepareOfferData[];

  onDayHeading: string;
  onDayNote: string;
  onDayChallenges: OnDayChallengeData[];

  quizmasterHeading: string;
  quizmasterLead: string;
  quizmasterDesc: string;
  quizmasterBullets: string[];
  quizmasterCloseDate: string;
  quizmasterCtaLabel: string;
  quizmasterFormUrl: string;
  quizmasterVisualNote: string;

  showQuizMasters?: boolean;
  quizMastersHeading: string;
  quizMastersSubtitle: string;
  quizMasters: QuizMasterData[];

  perksHeading: string;
  teamPerks: string[];
  prizesHeading: string;
  prizes: PrizeItemData[];

  partnersHeading: string;
  partners: PartnerData[];

  registerHeading: string;
  earlyBirdFee: string;
  earlyBirdLabel: string;
  earlyBirdClosedLabel: string;
  earlyBirdCloseISO: string;
  fee: string;
  regularLabel: string;
  feeUnitLabel: string;
  registerCloseNote: string;
  registerIncludesNote: string;
  registerCtaLabel: string;
  schoolsHeading: string;
  schoolsLead: string;
  schoolsCopy: string;

  watchHeading: string;
  watchDesc: string;
  watchBullets: string[];
  youtubeShortId: string;
  youtubeShortUrl: string;
  watchVideos: WatchVideoData[];
  watchCtaLabel: string;
  watchCtaUrl: string;

  highlightsHeading: string;
  highlightsSubtitle: string;
  previousHighlights: HighlightPhotoData[];

  testimonialsHeading: string;
  testimonials: TestimonialData[];

  faqHeading: string;
  faqLead: string;
  faqHelperTitle: string;
  faqItems: FaqItemData[];
}

export interface QQQResolvedContent {
  source: 'sanity' | 'static-fallback';
  settings: SiteSettingsData;
  page: QQQLandingPageData;
}
