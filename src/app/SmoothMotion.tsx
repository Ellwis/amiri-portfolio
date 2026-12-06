"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";
import "./motion.css";

export default function SmoothMotion() {
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    const setup = async () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const [lenisModule, gsapModule, scrollTriggerModule] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (cancelled) return;

      const Lenis = lenisModule.default;
      const gsap = gsapModule.gsap || gsapModule.default;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.9,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const context = gsap.context(() => {
        const revealTargets = gsap.utils.toArray<HTMLElement>(
          ".about-grid, .section-heading, .education-card, .contact-section .section-kicker, .contact-section h2, .contact-section > p, .contact-email, .contact-details"
        );

        revealTargets.forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 34 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        gsap.fromTo(".timeline-track",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".experience-list",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.6,
            },
          }
        );

        gsap.to(".ambient-one", {
          yPercent: 28,
          ease: "none",
          scrollTrigger: {
            trigger: ".site",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
          },
        });

        gsap.to(".ambient-two", {
          yPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: ".site",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });
      });

      cleanup = () => {
        context.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };

      ScrollTrigger.refresh();
    };

    void setup();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return null;
}
