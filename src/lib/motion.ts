import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const MOTION_ALLOWED = '(prefers-reduced-motion: no-preference)';

/**
 * Starts smooth scrolling and keeps ScrollTrigger in sync with it.
 * Nothing runs while the visitor prefers reduced motion, and a change to that
 * setting takes effect without a reload.
 *
 * @returns a function that removes everything this set up.
 */
export function initMotion(): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();

  media.add(MOTION_ALLOWED, () => {
    const lenis = new Lenis({ anchors: true });
    const tick = (seconds: number) => lenis.raf(seconds * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      // Restore GSAP's default lag smoothing.
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  });

  return () => media.revert();
}

/**
 * Scroll-driven hero intro: the content lifts and fades while the glow grows and
 * the horizon line opens up. Expects `data-hero-*` elements inside `root`.
 */
export function animateHeroScroll(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia(root);

  media.add(MOTION_ALLOWED, () => {
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root, start: 0, end: 'bottom top', scrub: true },
      })
      .to('[data-hero-content]', { yPercent: -16, opacity: 0.1 }, 0)
      .to('[data-hero-glow]', { scale: 1.35, yPercent: 18 }, 0)
      .to('[data-hero-cue]', { opacity: 0, duration: 0.1 }, 0)
      .fromTo('[data-hero-line]', { scaleX: 0.25 }, { scaleX: 1 }, 0);
  });

  return () => media.revert();
}

/**
 * Fades content up once, the first time it scrolls into view. Elements marked
 * `data-reveal` inside `root` follow one another; without any, `root` moves.
 * Keyboard focus inside `root` shows it at once.
 */
export function animateReveal(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();

  media.add(MOTION_ALLOWED, () => {
    const items = root.querySelectorAll('[data-reveal]');

    const tween = gsap.from(items.length > 0 ? items : root, {
      y: 24,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: root,
        // When the top is 80% down the screen. Content near the end of the page
        // may never get that high on a tall screen, so it starts just before
        // the end of the scroll instead.
        start: () =>
          Math.min(
            root.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.8,
            ScrollTrigger.maxScroll(window) - 1,
          ),
        once: true,
      },
    });
    // Keyboard focus only: moving content on a mouse press would pull the link
    // out from under the pointer and lose the click.
    const show = (event: Event) => {
      if ((event.target as Element).matches(':focus-visible')) tween.progress(1);
    };
    root.addEventListener('focusin', show);

    return () => root.removeEventListener('focusin', show);
  });

  return () => media.revert();
}
