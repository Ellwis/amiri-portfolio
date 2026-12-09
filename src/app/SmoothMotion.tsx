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
        lerp: 0.075,
        smoothWheel: true,
        wheelMultiplier: 0.92,
      });

      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      let revertProjectMedia = () => {};
      const context = gsap.context(() => {
        // About: split the headline into words and reveal them in sequence.
        const aboutHeading = document.querySelector<HTMLElement>(".about-grid h2");
        if (aboutHeading) {
          const originalText = aboutHeading.textContent?.trim() ?? "";
          aboutHeading.setAttribute("aria-label", originalText);
          aboutHeading.innerHTML = originalText
            .split(/\s+/)
            .map((word) => `<span class="word-reveal" aria-hidden="true">${word}</span>`)
            .join(" ");

          gsap.fromTo(
            aboutHeading.querySelectorAll(".word-reveal"),
            { yPercent: 115, rotateX: -35, autoAlpha: 0, transformOrigin: "50% 100%" },
            {
              yPercent: 0,
              rotateX: 0,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.075,
              ease: "power4.out",
              scrollTrigger: { trigger: aboutHeading, start: "top 82%", once: true },
            }
          );
        }

        gsap.fromTo(
          ".about-copy",
          { y: 70, autoAlpha: 0, filter: "blur(10px)" },
          {
            y: 0,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".about-grid", start: "top 78%", once: true },
          }
        );

        // Experience: alternating lateral entrances with a linked timeline draw.
        gsap.fromTo(
          ".experience-item",
          { x: (index: number) => (index % 2 === 0 ? -90 : 90), y: 24, rotateY: (index: number) => (index % 2 === 0 ? -8 : 8), autoAlpha: 0 },
          {
            x: 0,
            y: 0,
            rotateY: 0,
            autoAlpha: 1,
            duration: 1,
            stagger: 0.16,
            ease: "power3.out",
            scrollTrigger: { trigger: ".experience-list", start: "top 78%", once: true },
          }
        );

        gsap.fromTo(
          ".timeline-track",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: ".experience-list",
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.65,
            },
          }
        );

        // Skills: 3D card entrance with a cascading rhythm.
        gsap.fromTo(
          ".skill-card",
          { y: 100, rotateX: 22, rotateZ: (index: number) => (index % 2 ? 3 : -3), scale: 0.88, autoAlpha: 0 },
          {
            y: 0,
            rotateX: 0,
            rotateZ: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 1.05,
            stagger: 0.14,
            ease: "back.out(1.35)",
            scrollTrigger: { trigger: ".skill-grid", start: "top 82%", once: true },
          }
        );

        // Projects: a pinned horizontal chapter on wide screens.
        const projectMedia = gsap.matchMedia();
        revertProjectMedia = () => projectMedia.revert();
        projectMedia.add("(min-width: 900px)", () => {
          const section = document.querySelector<HTMLElement>(".projects-section");
          const track = document.querySelector<HTMLElement>(".roadmap-list");
          if (!section || !track) return;

          const horizontalDistance = () => Math.max(0, track.scrollWidth - section.clientWidth);
          gsap.to(track, {
            x: () => -horizontalDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top+=24",
              end: () => `+=${horizontalDistance()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          gsap.fromTo(
            ".roadmap-node",
            { y: 65, rotateY: -10, scale: 0.92, autoAlpha: 0 },
            {
              y: 0,
              rotateY: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: section, start: "top 65%", once: true },
            }
          );

        });

        // Education: rise out of depth; contact: oversized editorial reveal.
        gsap.fromTo(
          ".education-card",
          { y: 85, rotateX: 18, scale: 0.9, autoAlpha: 0, filter: "blur(8px)" },
          {
            y: 0,
            rotateX: 0,
            scale: 1,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: { trigger: ".education-card", start: "top 84%", once: true },
          }
        );

        gsap.fromTo(
          ".contact-section h2",
          { y: 90, scale: 0.92, autoAlpha: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            clipPath: "inset(0 0 0% 0)",
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: { trigger: ".contact-section", start: "top 72%", once: true },
          }
        );

        gsap.fromTo(
          ".contact-section .section-kicker, .contact-section > p, .contact-email, .contact-details",
          { y: 35, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: ".contact-section", start: "top 68%", once: true },
          }
        );

        // Ambient layers and hero portrait move at different scroll speeds.
        gsap.to(".ambient-one", {
          yPercent: 32,
          ease: "none",
          scrollTrigger: { trigger: ".site", start: "top top", end: "bottom bottom", scrub: 1.4 },
        });
        gsap.to(".ambient-two", {
          yPercent: -26,
          ease: "none",
          scrollTrigger: { trigger: ".site", start: "top top", end: "bottom bottom", scrub: 1.6 },
        });
        gsap.to(".orbit-a", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 },
        });
        gsap.to(".orbit-b", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.4 },
        });
        gsap.to(".hero-copy", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 },
        });

        // Magnetic controls and a lightweight cursor for mouse/trackpad devices.
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        if (finePointer) {
          const cursor = document.createElement("div");
          cursor.className = "cursor-orb";
          cursor.setAttribute("aria-hidden", "true");
          document.body.appendChild(cursor);

          const cursorX = gsap.quickTo(cursor, "x", { duration: 0.22, ease: "power3.out" });
          const cursorY = gsap.quickTo(cursor, "y", { duration: 0.22, ease: "power3.out" });
          const moveCursor = (event: PointerEvent) => {
            cursorX(event.clientX);
            cursorY(event.clientY);
          };
          window.addEventListener("pointermove", moveCursor, { passive: true });

          const magneticElements = gsap.utils.toArray<HTMLElement>(
            ".button-primary, .button-ghost, .top-cta, .contact-email"
          );
          const magneticCleanups = magneticElements.map((element) => {
            const move = (event: PointerEvent) => {
              const bounds = element.getBoundingClientRect();
              const dx = event.clientX - (bounds.left + bounds.width / 2);
              const dy = event.clientY - (bounds.top + bounds.height / 2);
              gsap.to(element, { x: dx * 0.16, y: dy * 0.2, duration: 0.35, ease: "power3.out", overwrite: true });
              cursor.classList.add("is-hovering");
            };
            const leave = () => {
              gsap.to(element, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)", overwrite: true });
              cursor.classList.remove("is-hovering");
            };
            element.addEventListener("pointermove", move);
            element.addEventListener("pointerleave", leave);
            return () => {
              element.removeEventListener("pointermove", move);
              element.removeEventListener("pointerleave", leave);
            };
          });

          context.add(() => {
            window.removeEventListener("pointermove", moveCursor);
            magneticCleanups.forEach((remove) => remove());
            cursor.remove();
          });
        }
      });

      cleanup = () => {
        revertProjectMedia();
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
