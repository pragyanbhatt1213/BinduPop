import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { detectSwipeAction, wrapIndex } from '../utils/gallery';

interface LightboxEntry {
  id: string;
  title: string;
  description: string;
  meta: string;
  alt: string;
  src: string;
  avifSrc: string;
  instagramUrl: string;
}

gsap.registerPlugin(ScrollTrigger, Flip);

function initSite(): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initHeaderScroll();
  initMobileNav();
  initAnimations(prefersReducedMotion);
  initLightbox(prefersReducedMotion);
}

function initHeaderScroll(): void {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 80);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

function initMobileNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const nav = document.querySelector<HTMLElement>('[data-site-nav]');
  if (!toggle || !nav) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initAnimations(prefersReducedMotion: boolean): void {
  if (prefersReducedMotion) {
    return;
  }

  // 1. Hero SVG dot ring signature: 1.6s total staggered reveal outside the mirror
  const dots = gsap.utils.toArray<SVGCircleElement>('.hero-dot');
  if (dots.length > 0) {
    gsap.from(dots, {
      scale: 0,
      opacity: 0,
      transformOrigin: 'center center',
      duration: 0.45,
      stagger: {
        amount: 1.15,
        from: 'start',
      },
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // 2. Hero text: fade and rise 16px, 0.7s, 0.1s stagger
  const heroCopy = gsap.utils.toArray<HTMLElement>('[data-hero-reveal]');
  if (heroCopy.length > 0) {
    gsap.from(heroCopy, {
      y: 16,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // 3. Hero mirror: scale 0.96 -> 1 with soft fade, 0.9s (never hidden at opacity 0 on load)
  const heroMirror = document.querySelector<HTMLElement>('[data-hero-mirror]');
  if (heroMirror) {
    gsap.from(heroMirror, {
      scale: 0.96,
      opacity: 0.35,
      duration: 0.9,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // 4. Gallery: ScrollTrigger reveal, rise 24px, 0.6s, 0.12s stagger, once only
  const galleryGrid = document.querySelector<HTMLElement>('[data-gallery-grid]');
  const cards = gsap.utils.toArray<HTMLElement>('[data-gallery-card]');
  if (galleryGrid && cards.length > 0) {
    gsap.from(cards, {
      y: 24,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: galleryGrid,
        start: 'top 84%',
        once: true,
      },
    });
  }

  // 5. Custom order steps: dotted line draws with scroll
  const ordersSection = document.querySelector<HTMLElement>('[data-orders-section]');
  const orderDots = gsap.utils.toArray<HTMLElement>('[data-orders-dot]');
  if (ordersSection && orderDots.length > 0) {
    gsap.from(orderDots, {
      scale: 0,
      opacity: 0,
      duration: 0.35,
      stagger: 0.035,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: ordersSection,
        start: 'top 84%',
        once: true,
      },
    });
  }
}

function initLightbox(prefersReducedMotion: boolean): void {
  const dataEl = document.getElementById('gallery-lightbox-data');
  const lightbox = document.querySelector<HTMLElement>('[data-lightbox]');
  const lightboxMedia = document.querySelector<HTMLElement>('[data-lightbox-media]');
  const lightboxImg = document.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const lightboxAvif = document.querySelector<HTMLSourceElement>('[data-lightbox-avif]');
  const lightboxTitle = document.querySelector<HTMLElement>('[data-lightbox-title]');
  const lightboxDesc = document.querySelector<HTMLElement>('[data-lightbox-desc]');
  const lightboxMeta = document.querySelector<HTMLElement>('[data-lightbox-meta]');
  const lightboxIg = document.querySelector<HTMLAnchorElement>('[data-lightbox-ig]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  const backdropBtn = document.querySelector<HTMLButtonElement>('[data-lightbox-backdrop]');
  const prevBtn = document.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-lightbox-next]');

  if (
    !dataEl ||
    !lightbox ||
    !lightboxMedia ||
    !lightboxImg ||
    !lightboxAvif ||
    !lightboxTitle ||
    !lightboxDesc ||
    !lightboxMeta ||
    !lightboxIg ||
    !closeBtn ||
    !backdropBtn ||
    !prevBtn ||
    !nextBtn
  ) {
    return;
  }

  let items: LightboxEntry[] = [];
  try {
    items = JSON.parse(dataEl.textContent || '[]') as LightboxEntry[];
  } catch {
    return;
  }
  if (items.length === 0) return;

  const triggers = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-gallery-trigger]'));
  let activeIndex = 0;
  let lastTrigger: HTMLButtonElement | null = null;
  let isOpen = false;
  let touchStartX = 0;
  let touchStartY = 0;

  const renderItem = (index: number) => {
    const entry = items[index];
    if (!entry) return;
    lightboxAvif.srcset = entry.avifSrc;
    lightboxImg.src = entry.src;
    lightboxImg.alt = entry.alt;
    lightboxTitle.textContent = entry.title;
    lightboxDesc.textContent = entry.description;
    lightboxMeta.textContent = entry.meta;
    lightboxIg.href = entry.instagramUrl;
  };

  const openAt = (index: number, triggerBtn: HTMLButtonElement) => {
    activeIndex = wrapIndex(index, 0, items.length);
    lastTrigger = triggerBtn;
    renderItem(activeIndex);

    const sourceMedia = triggerBtn.querySelector<HTMLElement>('[data-card-media]');
    let flipState: Flip.FlipState | null = null;

    if (!prefersReducedMotion && sourceMedia) {
      sourceMedia.setAttribute('data-flip-id', 'bindupop-viewer');
      flipState = Flip.getState(sourceMedia);
      sourceMedia.removeAttribute('data-flip-id');
      lightboxMedia.setAttribute('data-flip-id', 'bindupop-viewer');
    }

    isOpen = true;
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Force layout before adding open class / running Flip
    void lightbox.offsetWidth;
    lightbox.classList.add('is-open');

    if (flipState) {
      Flip.from(flipState, {
        targets: lightboxMedia,
        duration: 0.48,
        ease: 'power3.out',
        absolute: true,
        clearProps: 'transform,width,height,top,left',
      });
    }

    closeBtn.focus();
  };

  const closeViewer = () => {
    if (!isOpen) return;
    isOpen = false;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxMedia.removeAttribute('data-flip-id');
    document.body.style.overflow = '';

    const finishClose = () => {
      if (!isOpen) {
        lightbox.hidden = true;
      }
      if (lastTrigger) {
        lastTrigger.focus();
      }
    };

    if (prefersReducedMotion) {
      finishClose();
    } else {
      window.setTimeout(finishClose, 280);
    }
  };

  const step = (delta: number) => {
    if (!isOpen) return;
    activeIndex = wrapIndex(activeIndex, delta, items.length);
    renderItem(activeIndex);

    if (!prefersReducedMotion) {
      gsap.fromTo(
        lightboxMedia,
        { opacity: 0.55, scale: 0.985 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.28,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.index ?? '0');
      openAt(Number.isNaN(idx) ? 0 : idx, btn);
    });
  });

  closeBtn.addEventListener('click', closeViewer);
  backdropBtn.addEventListener('click', closeViewer);
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));

  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeViewer();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  });

  lightbox.addEventListener(
    'touchstart',
    (event) => {
      const touch = event.touches[0];
      if (!touch) return;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    'touchend',
    (event) => {
      const touch = event.changedTouches[0];
      if (!touch) return;
      const action = detectSwipeAction(touchStartX, touchStartY, touch.clientX, touch.clientY);
      if (action === 'next') {
        step(1);
      } else if (action === 'prev') {
        step(-1);
      } else if (action === 'close') {
        closeViewer();
      }
    },
    { passive: true }
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSite);
} else {
  initSite();
}
