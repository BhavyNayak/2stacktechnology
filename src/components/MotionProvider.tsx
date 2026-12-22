"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Site-wide motion:
 *  - Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
 *  - [data-reveal] elements fade and rise into view in staggered batches
 *  - [data-draw] elements scale in along X (process connector lines)
 * Everything is skipped when the user prefers reduced motion. In that case the
 * `motion-ok` class is never added, so content is visible from the start.
 */
export function MotionProvider() {
  const pathname = usePathname();

  // Smooth scroll, set up once
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion-ok")) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Reveal animations, rebuilt on every route change
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion-ok")) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      ScrollTrigger.batch(items, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, overwrite: true }),
      });
      // Anything already above the fold when the route loads
      requestAnimationFrame(() => ScrollTrigger.refresh());

      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 45%", scrub: 0.6 } },
        );
      });
    });

    // Safety net: never leave content hidden if something goes wrong
    const failsafe = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && getComputedStyle(el).opacity === "0") gsap.to(el, { opacity: 1, y: 0, duration: 0.6 });
      });
    }, 1800);

    return () => {
      window.clearTimeout(failsafe);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
