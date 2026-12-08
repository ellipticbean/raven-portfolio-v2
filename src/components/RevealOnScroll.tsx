"use client";

import { useEffect } from "react";

// Fades sections in as they scroll into view. Anything marked with
// data-reveal is affected. Without JavaScript everything just shows normally.
export default function RevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const pending = new Set(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const show = (el: Element) => {
      el.classList.add("is-visible");
      pending.delete(el as HTMLElement);
    };

    // Reveal anything whose top has come into the bottom part of the screen
    const check = () => {
      const line = window.innerHeight * 0.95;
      for (const el of pending) {
        if (el.getBoundingClientRect().top < line) show(el);
      }
      if (!pending.size) stop();
    };

    // Anything already on screen stays put, so nothing flickers on load
    check();
    root.classList.add("reveal-ready");

    const observer: IntersectionObserver | null =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, obs) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  show(entry.target);
                  obs.unobserve(entry.target);
                }
              }
            },
            { rootMargin: "0px 0px -5% 0px", threshold: 0 }
          )
        : null;
    pending.forEach((el) => observer?.observe(el));

    // Plain scroll events as a backup, in case the observer is slow or missing
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);

    function stop() {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    }

    return () => {
      observer?.disconnect();
      stop();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
