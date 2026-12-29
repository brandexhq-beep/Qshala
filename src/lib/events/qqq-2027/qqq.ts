import { QQQ_CONFIG, QT_COMPANION_STATES, SAMPLE_CLUES, TRIVIA_FACTS } from './qqq2027';
import type { SampleClueData } from './types';

interface RuntimeConfig {
  eventStartISO?: string;
  regCloseISO?: string;
  earlyBirdCloseISO?: string;
  earlyBirdFee?: string;
  earlyBirdClosedLabel?: string;
  fee?: string;
  sampleClues?: SampleClueData[];
  triviaFacts?: string[];
}

function readRuntimeConfig(): RuntimeConfig {
  const el = document.getElementById('qqq-runtime-config');
  if (!el?.textContent) return {};
  try {
    return JSON.parse(el.textContent) as RuntimeConfig;
  } catch {
    return {};
  }
}

const runtimeConfig = readRuntimeConfig();
const ACTIVE_CLUES: readonly SampleClueData[] =
  runtimeConfig.sampleClues && runtimeConfig.sampleClues.length > 0
    ? runtimeConfig.sampleClues
    : SAMPLE_CLUES.map((c) => ({
        question: c.question,
        options: [...c.options] as [string, string, string],
        correctIndex: c.correctIndex,
        explanation: c.explanation,
      }));
const ACTIVE_TRIVIA: readonly string[] =
  runtimeConfig.triviaFacts && runtimeConfig.triviaFacts.length > 0
    ? runtimeConfig.triviaFacts
    : TRIVIA_FACTS;

const EVENT_DATE = new Date(runtimeConfig.eventStartISO || QQQ_CONFIG.eventStartISO).getTime();
const REG_CLOSE_DATE = new Date(runtimeConfig.regCloseISO || QQQ_CONFIG.regCloseISO).getTime();
const EARLY_BIRD_CLOSE_DATE = new Date(
  runtimeConfig.earlyBirdCloseISO || QQQ_CONFIG.earlyBirdCloseISO,
).getTime();
const PREVIEW_CLOSED = new URLSearchParams(window.location.search).get('previewClosed') === '1';
const PREVIEW_EB_CLOSED =
  new URLSearchParams(window.location.search).get('previewEarlyBirdClosed') === '1';

// Snappy Page Loader Dismissal + Choreographed Hero Reveal
const pageLoader = document.getElementById('page-loader');
const revealHero = () => {
  document.documentElement.classList.remove('hero-pending');
  document.documentElement.classList.add('hero-revealed');
};

if (pageLoader) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dismissLoader = () => {
    pageLoader.classList.add('is-done');
    revealHero();
    window.setTimeout(() => pageLoader.remove(), reducedMotion ? 0 : 400);
  };
  if (reducedMotion) {
    dismissLoader();
  } else {
    const minDelay = new Promise<void>((resolve) => window.setTimeout(resolve, 680));
    const domReady =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener('load', () => resolve(), { once: true }));
    Promise.race([Promise.all([minDelay, domReady]), new Promise<void>((r) => window.setTimeout(r, 1200))]).then(
      dismissLoader,
    );
  }
} else {
  revealHero();
}

function setText(id: string, val: string): void {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function updateCountdownAndStatus(): void {
  const now = Date.now();
  const isClosed = PREVIEW_CLOSED || now > REG_CLOSE_DATE;

  const closedBanner = document.getElementById('closed-banner');
  const statusText = document.getElementById('registration-status-text');
  const regSectionCta = document.getElementById('reg-section-cta');
  const regSectionClosed = document.getElementById('reg-section-closed');
  const registerButtons = document.querySelectorAll<HTMLElement>('.register-cta');

  if (isClosed) {
    closedBanner?.classList.remove('hidden');
    statusText?.classList.add('hidden');
    regSectionCta?.classList.add('hidden');
    regSectionClosed?.classList.remove('hidden');
    registerButtons.forEach((btn) => btn.classList.add('hidden'));
  }

  const diff = Math.max(0, EVENT_DATE - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  setText('cd-days', String(days).padStart(2, '0'));
  setText('cd-hours', String(hours).padStart(2, '0'));
  setText('cd-mins', String(mins).padStart(2, '0'));
  setText('cd-secs', String(secs).padStart(2, '0'));
}

let countdownTimerId: number | undefined;

function scheduleNextTick(): void {
  window.clearTimeout(countdownTimerId);
  if (document.hidden) return;
  const now = Date.now();
  if (now > EVENT_DATE) return;
  const delay = 1000 - (now % 1000) + 16;
  countdownTimerId = window.setTimeout(() => {
    updateCountdownAndStatus();
    scheduleNextTick();
  }, delay);
}

function updatePricingState(): void {
  const isEbClosed = PREVIEW_EB_CLOSED || PREVIEW_CLOSED || Date.now() > EARLY_BIRD_CLOSE_DATE;
  const ebTier = document.getElementById('early-bird-tier');
  const regTier = document.getElementById('regular-tier');
  const ebBadge = document.getElementById('eb-status-badge');
  const stickyFeeVal = document.getElementById('mobile-sticky-fee-val');

  if (isEbClosed) {
    ebTier?.classList.remove('is-active');
    ebTier?.classList.add('is-closed');
    regTier?.classList.add('is-active');
    if (ebBadge) {
      ebBadge.textContent = runtimeConfig.earlyBirdClosedLabel || QQQ_CONFIG.earlyBirdClosedLabel;
    }
    if (stickyFeeVal) {
      stickyFeeVal.textContent = runtimeConfig.fee || QQQ_CONFIG.fee;
    }
  }
}

updatePricingState();
updateCountdownAndStatus();
scheduleNextTick();

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    updateCountdownAndStatus();
    scheduleNextTick();
  } else {
    window.clearTimeout(countdownTimerId);
  }
});

// Hero QT Interactive Stage (Crack a Clue + Fun Trivia)
let qtMode: 'clue' | 'trivia' = 'clue';
let clueIndex = 0;
let triviaIndex = 0;

const modeTabs = document.querySelectorAll<HTMLButtonElement>('[data-qt-mode]');
const cluePanel = document.getElementById('qt-clue-panel');
const triviaPanel = document.getElementById('qt-trivia-panel');
const clueQuestionEl = document.getElementById('clue-question');
const clueOptionsEl = document.getElementById('clue-options');
const clueFeedbackEl = document.getElementById('clue-feedback');
const triviaTextEl = document.getElementById('trivia-text');
const triviaBubbleEl = document.getElementById('trivia-bubble');
const qtHeroImg = document.getElementById('qt-hero-img') as HTMLImageElement | null;
const qtStageActionBtn = document.getElementById('qt-stage-action-btn');

function setHeroQtPose(src: string, alt: string): void {
  if (!qtHeroImg) return;
  qtHeroImg.src = src;
  qtHeroImg.alt = alt;
}

function renderClue(index: number): void {
  const clue = ACTIVE_CLUES[index];
  if (!clue || !clueQuestionEl || !clueOptionsEl || !clueFeedbackEl) return;

  clueQuestionEl.textContent = clue.question;
  clueFeedbackEl.textContent = 'Pick an option to check your answer.';
  clueFeedbackEl.className = 'clue-feedback is-empty';
  clueFeedbackEl.setAttribute('aria-hidden', 'true');

  const buttons = clueOptionsEl.querySelectorAll<HTMLButtonElement>('.clue-option-btn');
  buttons.forEach((btn, i) => {
    btn.textContent = clue.options[i] ?? '';
    btn.classList.remove('is-correct', 'is-wrong');
    btn.disabled = false;
  });

  setHeroQtPose(QQQ_CONFIG.assets.qtSherlock, 'QT the Black Cat solving a quiz clue');
}

clueOptionsEl?.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.clue-option-btn');
  if (!btn || !clueFeedbackEl) return;

  const picked = Number(btn.dataset.clueOpt);
  const clue = ACTIVE_CLUES[clueIndex];
  if (!clue) return;
  const allBtns = clueOptionsEl.querySelectorAll<HTMLButtonElement>('.clue-option-btn');

  if (picked === clue.correctIndex) {
    allBtns.forEach((b) => {
      b.disabled = true;
      b.classList.remove('is-wrong');
    });
    btn.classList.add('is-correct');
    clueFeedbackEl.textContent = `Spot on! ${clue.explanation}`;
    clueFeedbackEl.className = 'clue-feedback is-correct';
    clueFeedbackEl.setAttribute('aria-hidden', 'false');
    setHeroQtPose(QQQ_CONFIG.assets.qtHappy, 'QT the Black Cat celebrating a correct answer');
  } else {
    btn.classList.add('is-wrong');
    clueFeedbackEl.textContent = 'Close! Look at the clue again and try another option.';
    clueFeedbackEl.className = 'clue-feedback is-wrong';
    clueFeedbackEl.setAttribute('aria-hidden', 'false');
    setHeroQtPose(QQQ_CONFIG.assets.qtSherlock, 'QT the Black Cat thinking about the clue');
  }
});

function activateQtTab(tab: HTMLButtonElement): void {
  const mode = tab.dataset.qtMode === 'trivia' ? 'trivia' : 'clue';
  qtMode = mode;
  modeTabs.forEach((t) => {
    const active = t === tab;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });

  if (mode === 'clue') {
    cluePanel?.classList.remove('is-inactive');
    cluePanel?.setAttribute('aria-hidden', 'false');
    triviaPanel?.classList.add('is-inactive');
    triviaPanel?.setAttribute('aria-hidden', 'true');
    if (qtStageActionBtn) qtStageActionBtn.textContent = 'Next Question';
    renderClue(clueIndex);
  } else {
    cluePanel?.classList.add('is-inactive');
    cluePanel?.setAttribute('aria-hidden', 'true');
    triviaPanel?.classList.remove('is-inactive');
    triviaPanel?.setAttribute('aria-hidden', 'false');
    if (qtStageActionBtn) qtStageActionBtn.textContent = 'Generate Trivia';
    setHeroQtPose(QQQ_CONFIG.assets.qtHero, 'QT the Black Cat holding a glowing lightbulb');
  }
}

modeTabs.forEach((tab, idx) => {
  tab.addEventListener('click', () => activateQtTab(tab));
  tab.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + modeTabs.length) % modeTabs.length;
      const nextTab = modeTabs[nextIdx];
      nextTab?.focus();
      if (nextTab) activateQtTab(nextTab);
    }
  });
});

qtStageActionBtn?.addEventListener('click', () => {
  if (qtMode === 'clue') {
    clueIndex = (clueIndex + 1) % ACTIVE_CLUES.length;
    if (triviaBubbleEl) {
      triviaBubbleEl.style.transform = 'scale(0.97)';
      window.setTimeout(() => {
        renderClue(clueIndex);
        triviaBubbleEl.style.transform = 'scale(1)';
      }, 110);
    } else {
      renderClue(clueIndex);
    }
    return;
  }

  triviaIndex = (triviaIndex + 1) % ACTIVE_TRIVIA.length;
  if (!triviaTextEl || !triviaBubbleEl) return;
  triviaBubbleEl.style.transform = 'scale(0.97)';
  window.setTimeout(() => {
    triviaTextEl.textContent = ACTIVE_TRIVIA[triviaIndex];
    triviaBubbleEl.style.transform = 'scale(1)';
  }, 110);
});

// Mobile Drawer
const menuBtn = document.getElementById('mobile-menu-toggle');
const drawer = document.getElementById('mobile-drawer');

function closeDrawer(restoreFocus = false): void {
  if (!drawer || !menuBtn) return;
  const wasOpen = drawer.classList.contains('open');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  menuBtn.setAttribute('aria-expanded', 'false');
  if (restoreFocus && wasOpen) menuBtn.focus();
}

menuBtn?.addEventListener('click', () => {
  if (!drawer || !menuBtn) return;
  const open = drawer.classList.toggle('open');
  drawer.setAttribute('aria-hidden', String(!open));
  menuBtn.setAttribute('aria-expanded', String(open));
  if (open) {
    drawer.querySelector<HTMLElement>('.mobile-drawer-link')?.focus();
  }
});

drawer?.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  if (target === drawer) {
    closeDrawer(true);
  } else if (target.closest('.mobile-drawer-link') || target.closest('.register-cta')) {
    closeDrawer(false);
  }
});

// Scroll-Reactive QT Companion + Footer Collision Avoidance
const companionEl = document.getElementById('qt-companion');
const companionToggle = document.getElementById('qt-companion-toggle');
const companionBubble = document.getElementById('qt-companion-bubble');
const companionImg = document.getElementById('qt-companion-img') as HTMLImageElement | null;
const companionText = document.getElementById('qt-companion-text');
const footerEl = document.getElementById('site-footer');

function closeCompanionBubble(): void {
  if (!companionBubble || !companionToggle) return;
  companionBubble.classList.add('hidden');
  companionToggle.setAttribute('aria-expanded', 'false');
}

if ('IntersectionObserver' in window && footerEl && companionEl) {
  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const atFooter = entry.isIntersecting;
        companionEl.classList.toggle('is-docked', atFooter);
        if (atFooter) closeCompanionBubble();
      });
    },
    { threshold: 0.08 },
  );
  footerObserver.observe(footerEl);
}

// Mobile-only sticky CTA bar (visible only between Hero and Register/Footer)
const mobileStickyCta = document.getElementById('mobile-sticky-cta');
const mobileStickyLink = mobileStickyCta?.querySelector<HTMLAnchorElement>('.mobile-sticky-btn');
const heroSectionEl = document.getElementById('home');
const registerSectionEl = document.getElementById('register');

if ('IntersectionObserver' in window && mobileStickyCta && heroSectionEl) {
  let heroVisible = true;
  let registerVisible = false;
  let footerVisible = false;

  const syncMobileStickyCta = () => {
    const isClosed = PREVIEW_CLOSED || Date.now() > REG_CLOSE_DATE;
    const shouldShow = !isClosed && !heroVisible && !registerVisible && !footerVisible;
    mobileStickyCta.classList.toggle('is-visible', shouldShow);
    mobileStickyCta.setAttribute('aria-hidden', String(!shouldShow));
    if (mobileStickyLink) {
      mobileStickyLink.tabIndex = shouldShow ? 0 : -1;
    }
  };

  const stickyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.target === heroSectionEl) heroVisible = entry.isIntersecting;
        if (entry.target === registerSectionEl) registerVisible = entry.isIntersecting;
        if (entry.target === footerEl) footerVisible = entry.isIntersecting;
      });
      syncMobileStickyCta();
    },
    { threshold: 0.05 },
  );

  stickyObserver.observe(heroSectionEl);
  if (registerSectionEl) stickyObserver.observe(registerSectionEl);
  if (footerEl) stickyObserver.observe(footerEl);
}

companionToggle?.addEventListener('click', () => {
  if (!companionBubble || !companionToggle) return;
  const isHidden = companionBubble.classList.toggle('hidden');
  companionToggle.setAttribute('aria-expanded', String(!isHidden));
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer(true);
    closeCompanionBubble();
  }
});

// Scroll-Spy for Nav & QT Companion
const navLinks = document.querySelectorAll<HTMLAnchorElement>('.nav-link[data-section]');
const observedIds = Array.from(
  new Set([
    ...Array.from(navLinks).map((l) => l.dataset.section ?? ''),
    ...QT_COMPANION_STATES.map((s) => s.id),
  ]),
).filter(Boolean);

const observedSections = observedIds
  .map((id) => document.getElementById(id))
  .filter((el): el is HTMLElement => el !== null);

if ('IntersectionObserver' in window && observedSections.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;

        navLinks.forEach((link) => {
          if (observedIds.includes(id)) {
            link.classList.toggle('active', link.dataset.section === id);
          }
        });

        const companionState = QT_COMPANION_STATES.find((s) => s.id === id);
        if (companionState && companionImg && companionText) {
          companionImg.src = companionState.qt;
          companionText.textContent = companionState.text;
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' },
  );
  observedSections.forEach((sec) => observer.observe(sec));
}

// FAQ Category Filter
const faqFilterBtns = document.querySelectorAll<HTMLButtonElement>('[data-faq-filter]');
const faqItems = document.querySelectorAll<HTMLDetailsElement>('#faq-list .faq-item');

// Exclusive FAQ Accordion fallback (ensures only one open at a time in all browsers)
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item && other.open) {
        other.open = false;
      }
    });
  });
});

faqFilterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.faqFilter ?? 'all';
    faqFilterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });

    let firstVisibleOpened = false;
    faqItems.forEach((item) => {
      const match = filter === 'all' || item.dataset.faqCat === filter;
      item.classList.toggle('hidden', !match);
      if (match && !firstVisibleOpened) {
        item.open = true;
        firstVisibleOpened = true;
      } else if (!match) {
        item.open = false;
      }
    });
  });
});

// Copy Parent Registration Link
const copyParentBtn = document.getElementById('copy-parent-link-btn') as HTMLButtonElement | null;
if (copyParentBtn) {
  const defaultLabel = copyParentBtn.textContent?.trim() || 'Copy link for parents';
  let resetTimer: number | undefined;
  copyParentBtn.addEventListener('click', async () => {
    const url = copyParentBtn.dataset.copyUrl || window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      copyParentBtn.textContent = 'Link copied!';
    } catch {
      copyParentBtn.textContent = 'Copy unavailable';
    }
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      copyParentBtn.textContent = defaultLabel;
    }, 2200);
  });
}

// Watch Section Video Carousel (supports mixed portrait & landscape videos)
const watchTrack = document.getElementById('watch-carousel-track');
const watchPrevBtn = document.getElementById('watch-prev-btn') as HTMLButtonElement | null;
const watchNextBtn = document.getElementById('watch-next-btn') as HTMLButtonElement | null;

if (watchTrack && watchPrevBtn && watchNextBtn) {
  const updateWatchButtons = () => {
    const maxScroll = watchTrack.scrollWidth - watchTrack.clientWidth;
    watchPrevBtn.disabled = watchTrack.scrollLeft <= 4;
    watchNextBtn.disabled = maxScroll <= 4 || watchTrack.scrollLeft >= maxScroll - 4;
  };

  const scrollByCard = (direction: -1 | 1) => {
    const firstCard = watchTrack.querySelector<HTMLElement>('.video-card');
    const step = firstCard ? firstCard.offsetWidth + 20 : 300;
    watchTrack.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  watchPrevBtn.addEventListener('click', () => scrollByCard(-1));
  watchNextBtn.addEventListener('click', () => scrollByCard(1));
  watchTrack.addEventListener('scroll', updateWatchButtons, { passive: true });
  window.addEventListener('resize', updateWatchButtons, { passive: true });
  updateWatchButtons();
}

// Previous Edition Highlights Carousel
const highlightsTrack = document.getElementById('highlights-carousel-track');
const highlightsPrevBtn = document.getElementById('highlights-prev-btn') as HTMLButtonElement | null;
const highlightsNextBtn = document.getElementById('highlights-next-btn') as HTMLButtonElement | null;

if (highlightsTrack && highlightsPrevBtn && highlightsNextBtn) {
  const updateHighlightsButtons = () => {
    const maxScroll = highlightsTrack.scrollWidth - highlightsTrack.clientWidth;
    highlightsPrevBtn.disabled = highlightsTrack.scrollLeft <= 4;
    highlightsNextBtn.disabled = maxScroll <= 4 || highlightsTrack.scrollLeft >= maxScroll - 4;
  };

  const scrollHighlightByCard = (direction: -1 | 1) => {
    const firstCard = highlightsTrack.querySelector<HTMLElement>('.highlight-card');
    const step = firstCard ? firstCard.offsetWidth + 16 : 320;
    highlightsTrack.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  highlightsPrevBtn.addEventListener('click', () => scrollHighlightByCard(-1));
  highlightsNextBtn.addEventListener('click', () => scrollHighlightByCard(1));
  highlightsTrack.addEventListener('scroll', updateHighlightsButtons, { passive: true });
  window.addEventListener('resize', updateHighlightsButtons, { passive: true });
  updateHighlightsButtons();
}

// Highlights Photo Lightbox
const highlightTriggers = Array.from(
  document.querySelectorAll<HTMLButtonElement>('[data-highlight-idx]'),
);
const lightboxEl = document.getElementById('qqq-lightbox');
const lightboxImg = document.getElementById('qqq-lightbox-img') as HTMLImageElement | null;
const lightboxCaption = document.getElementById('qqq-lightbox-caption');
const lightboxCounter = document.getElementById('qqq-lightbox-counter');
const lightboxCloseBtn = document.getElementById('qqq-lightbox-close') as HTMLButtonElement | null;
const lightboxPrevBtn = document.getElementById('qqq-lightbox-prev') as HTMLButtonElement | null;
const lightboxNextBtn = document.getElementById('qqq-lightbox-next') as HTMLButtonElement | null;

if (highlightTriggers.length > 0 && lightboxEl && lightboxImg) {
  let activeIdx = 0;
  let lastTrigger: HTMLButtonElement | null = null;

  const renderLightboxSlide = (index: number) => {
    const total = highlightTriggers.length;
    activeIdx = ((index % total) + total) % total;
    const trigger = highlightTriggers[activeIdx];
    const src = trigger.dataset.fullSrc || '';
    const alt = trigger.dataset.alt || 'QShala Quriosity Quiz highlight';
    const caption = trigger.dataset.caption || '';

    lightboxImg.src = src;
    lightboxImg.alt = alt;

    if (lightboxCounter) {
      lightboxCounter.textContent = `${activeIdx + 1} / ${total}`;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = caption;
      lightboxCaption.hidden = !caption;
    }
  };

  const openLightbox = (index: number, trigger: HTMLButtonElement) => {
    lastTrigger = trigger;
    renderLightboxSlide(index);
    lightboxEl.hidden = false;
    lightboxEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxCloseBtn?.focus();
  };

  const closeLightbox = () => {
    if (lightboxEl.hidden) return;
    lightboxEl.hidden = true;
    lightboxEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastTrigger?.focus();
    lastTrigger = null;
  };

  highlightTriggers.forEach((btn, idx) => {
    btn.addEventListener('click', () => openLightbox(idx, btn));
  });

  lightboxEl.querySelectorAll('[data-lightbox-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  lightboxPrevBtn?.addEventListener('click', () => renderLightboxSlide(activeIdx - 1));
  lightboxNextBtn?.addEventListener('click', () => renderLightboxSlide(activeIdx + 1));

  document.addEventListener('keydown', (e) => {
    if (lightboxEl.hidden) return;
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      renderLightboxSlide(activeIdx - 1);
    } else if (e.key === 'ArrowRight') {
      renderLightboxSlide(activeIdx + 1);
    }
  });
}

// What's Happening on the Day Mind-Map Nodes
const mindmapNodes = document.querySelectorAll<HTMLButtonElement>('[data-mindmap-idx]');
const spotlightNum = document.getElementById('mindmap-spotlight-num');
const spotlightTitle = document.getElementById('mindmap-spotlight-title');
const spotlightDesc = document.getElementById('mindmap-spotlight-desc');

if (mindmapNodes.length && spotlightNum && spotlightTitle && spotlightDesc) {
  mindmapNodes.forEach((node) => {
    node.addEventListener('click', () => {
      mindmapNodes.forEach((n) => {
        const active = n === node;
        n.classList.toggle('is-active', active);
        n.setAttribute('aria-selected', String(active));
      });
      spotlightNum.textContent = node.dataset.mindmapNum || '';
      spotlightTitle.textContent = node.dataset.mindmapTitle || '';
      spotlightDesc.textContent = node.dataset.mindmapDesc || '';
    });
  });
}
