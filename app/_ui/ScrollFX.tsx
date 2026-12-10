"use client";
import { useEffect } from "react";

/**
 * Drives every scroll animation on the page with CSS variables, so it works the same on iOS Safari,
 * Android and desktop (CSS scroll-timelines aren't reliable on Safari yet).
 *  [data-scroll]   → --p goes 0→1 as the element travels from the bottom of the screen to the top
 *  [data-sticky]   → --p goes 0→1 while its sticky stage is pinned
 *  [data-hero]     → --p goes 0→1 over the first screen of scrolling (so it starts at rest)
 *  [data-reveal]   → gets .in once it enters the screen
 *  [data-bg]       → when its middle crosses the screen middle, the page background morphs to that color
 */
export default function ScrollFX() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    let raf = 0;

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { rootMargin: "0px 0px -12% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-scroll]").forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--p", reduce ? "0.5" : clamp((vh - r.top) / (vh + r.height)).toFixed(4));
      });
      document.querySelectorAll<HTMLElement>("[data-sticky]").forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--p", reduce ? "1" : clamp(-r.top / Math.max(1, r.height - vh)).toFixed(4));
      });
      document.querySelectorAll<HTMLElement>("[data-hero]").forEach((el) => {
        el.style.setProperty("--p", reduce ? "0" : clamp(window.scrollY / vh).toFixed(4));
      });
      let bg = "";
      document.querySelectorAll<HTMLElement>("[data-bg]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.55 && r.bottom > vh * 0.45) bg = el.dataset.bg || "";
      });
      if (bg) root.style.setProperty("--page", bg);
      else root.style.removeProperty("--page");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
