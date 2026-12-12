import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollExperience() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let lenis: Lenis | null = null;
    let cursor: HTMLDivElement | null = null;
    const cleanups: (() => void)[] = [];
    let tick: (time: number) => void = () => {};

    gsap.registerPlugin(ScrollTrigger);

    const navigate = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (typeof id !== 'string') return;
      if (lenis) lenis.scrollTo(`#${id}`, { duration: 1.5, offset: 0 });
      else document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    window.addEventListener('galaxy:navigate', navigate);
    cleanups.push(() => window.removeEventListener('galaxy:navigate', navigate));

    // Always begin the portfolio journey at the hero after the cinematic intro.
    const returnToOrigin = () => {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    };
    window.addEventListener('galaxy:intro-complete', returnToOrigin);
    cleanups.push(() => window.removeEventListener('galaxy:intro-complete', returnToOrigin));

    // The project modal asks us to pause smooth scrolling while it is open.
    const lockScroll = (event: Event) => {
      if ((event as CustomEvent<boolean>).detail === true) lenis?.stop();
      else lenis?.start();
    };
    window.addEventListener('galaxy:scroll-lock', lockScroll);
    cleanups.push(() => window.removeEventListener('galaxy:scroll-lock', lockScroll));

    if (!reduceMotion) {
      lenis = new Lenis({ duration: 1.35, smoothWheel: true, wheelMultiplier: 0.78, touchMultiplier: 1.15 });
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      gsap.utils.toArray<HTMLElement>('.content-panel, .contact-panel').forEach((panel) => {
        gsap.fromTo(panel, { y: 48, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: panel, start: 'top 82%', once: true },
        });
      });
      gsap.to('.galaxy-header', {
        backgroundColor: 'rgba(5, 5, 13, 0.88)', backdropFilter: 'blur(18px)',
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    }

    if (finePointer && !reduceMotion) {
      cursor = document.createElement('div');
      cursor.className = 'galaxy-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cursor);
      const xTo = gsap.quickTo(cursor, 'x', { duration: 0.22, ease: 'power3.out' });
      const yTo = gsap.quickTo(cursor, 'y', { duration: 0.22, ease: 'power3.out' });
      const move = (event: PointerEvent) => { xTo(event.clientX); yTo(event.clientY); };
      window.addEventListener('pointermove', move, { passive: true });
      cleanups.push(() => window.removeEventListener('pointermove', move));

      gsap.utils.toArray<HTMLElement>('.button-launch, .button-transmit, .header-comms, .contact-email').forEach((element) => {
        const moveMagnet = (event: PointerEvent) => {
          const rect = element.getBoundingClientRect();
          const dx = event.clientX - (rect.left + rect.width / 2);
          const dy = event.clientY - (rect.top + rect.height / 2);
          gsap.to(element, { x: dx * 0.1, y: dy * 0.13, duration: 0.35, ease: 'power3.out', overwrite: true });
          cursor?.classList.add('is-hovering');
        };
        const leave = () => {
          gsap.to(element, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.45)', overwrite: true });
          cursor?.classList.remove('is-hovering');
        };
        element.addEventListener('pointermove', moveMagnet);
        element.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          element.removeEventListener('pointermove', moveMagnet);
          element.removeEventListener('pointerleave', leave);
        });
      });
    }

    if (finePointer && !reduceMotion) {
      // Project cards are animated by framer-motion, so they only toggle the cursor state here (no GSAP transforms).
      gsap.utils.toArray<HTMLElement>('.planet-card').forEach((card) => {
        const enter = () => cursor?.classList.add('is-hovering');
        const leave = () => cursor?.classList.remove('is-hovering');
        card.addEventListener('pointerenter', enter);
        card.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          card.removeEventListener('pointerenter', enter);
          card.removeEventListener('pointerleave', leave);
        });
      });
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      cursor?.remove();
      if (lenis) {
        gsap.ticker.remove(tick);
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.killTweensOf('.galaxy-header');
    };
  }, []);

  return null;
}
