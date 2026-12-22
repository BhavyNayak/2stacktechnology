"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * All site motion in ~2 KB, with no animation library:
 *  [data-reveal]   fades and rises in when scrolled into view (CSS does the animating)
 *  [data-count]    counts up to its number when visible
 *  [data-steps]    marks the step nearest the middle of the screen as active (sticky process)
 *  .spotlight      a radial glow that follows the pointer (CSS vars --mx/--my)
 *  .magnetic       buttons that lean toward the pointer
 *  [data-tilt]     a gentle 3D parallax of its children on pointer move
 * Respects prefers-reduced-motion: `motion-reduce` is set instead of `motion-ok`, so content only fades (no movement,
 * no parallax, no marquees, no magnetic pull).
 */
export function Interactions() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const motionOk = root.classList.contains("motion-ok");
    const canReveal = motionOk || root.classList.contains("motion-reduce"); // reduced motion still gets opacity-only fades
    const cleanups: (() => void)[] = [];

    // ── Reveal on scroll, with sibling stagger ──
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)"));
    if (canReveal && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute("data-reveal")) : [];
            el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 8) * 70}ms`);
            el.classList.add("is-in");
            io.unobserve(el);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      revealEls.forEach((el) => el.classList.add("is-in"));
    }

    // ── Count-up numbers ──
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const cio = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        cio.unobserve(el);
        const to = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        if (!motionOk) { el.textContent = to + suffix; continue; }
        const t0 = performance.now(), dur = 1200;
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / dur);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }
    }, { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
    cleanups.push(() => cio.disconnect());

    // ── Sticky process: active step ──
    document.querySelectorAll<HTMLElement>("[data-steps]").forEach((list) => {
      const items = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
      const sio = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const idx = items.indexOf(e.target as HTMLElement);
          items.forEach((it, i) => it.toggleAttribute("data-active", i <= idx));
          list.style.setProperty("--progress", String((idx + 1) / items.length));
        }
      }, { rootMargin: "-45% 0px -45% 0px" });
      items.forEach((it) => sio.observe(it));
      cleanups.push(() => sio.disconnect());
    });

    // ── Pointer effects (fine pointers only) ──
    if (motionOk && window.matchMedia("(pointer: fine)").matches) {
      let raf = 0;
      let last: PointerEvent | null = null;
      const onMove = (ev: PointerEvent) => {
        last = ev;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const e = last!;
          const t = e.target as Element | null;
          const spot = t?.closest?.<HTMLElement>(".spotlight");
          if (spot) {
            const r = spot.getBoundingClientRect();
            spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
            spot.style.setProperty("--my", `${e.clientY - r.top}px`);
          }
          const mag = t?.closest?.<HTMLElement>(".magnetic");
          document.querySelectorAll<HTMLElement>(".magnetic.is-pulled").forEach((m) => {
            if (m !== mag) { m.classList.remove("is-pulled"); m.style.transform = ""; }
          });
          if (mag) {
            const r = mag.getBoundingClientRect();
            const x = (e.clientX - r.left - r.width / 2) * 0.22;
            const y = (e.clientY - r.top - r.height / 2) * 0.3;
            mag.classList.add("is-pulled");
            mag.style.transform = `translate(${x}px, ${y}px)`;
          }
          const tilt = t?.closest?.<HTMLElement>("[data-tilt-zone]")?.querySelector<HTMLElement>("[data-tilt]");
          if (tilt) {
            const zone = tilt.closest<HTMLElement>("[data-tilt-zone]")!.getBoundingClientRect();
            const nx = (e.clientX - zone.left) / zone.width - 0.5;
            const ny = (e.clientY - zone.top) / zone.height - 0.5;
            tilt.style.setProperty("--tx", nx.toFixed(3));
            tilt.style.setProperty("--ty", ny.toFixed(3));
          }
        });
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); });
    }

    return () => cleanups.forEach((c) => c());
  }, [pathname]);

  return null;
}
