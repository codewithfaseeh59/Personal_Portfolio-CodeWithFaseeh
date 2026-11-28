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
