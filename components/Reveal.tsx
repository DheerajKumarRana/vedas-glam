"use client";

import { useEffect } from "react";

/** Pieces that rise gently into place, each on its own, as they scroll into view. */
const PIECES = [
  ".facts li", ".cats__intro", ".cat", ".section__head", ".rail__tile", ".rail__mini", ".promo",
  ".process .section__title", ".process__steps li", ".customers__head", ".looks", ".about__photo", ".about__card", ".about__reel",
  ".visit__copy", ".visit__photo", ".visit__map", ".gallery__detail", ".faq__grid > *", ".product-grid > *", ".footer__grid > *",
].join(",");

/** Strips that swipe sideways on phones. */
const ROWS = ".closer, .rail__products";

const EASE = "cubic-bezier(.22, 1, .36, 1)";
const STEP = 90; // ms between neighbours that arrive together

/**
 * The page is complete without this: only what is still below the screen gets hidden, and nothing is
 * left on the elements once they have appeared. Skipped for people who prefer less motion.
 */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight;
    const show = (el: Element, order: number) => {
      if (!el.hasAttribute("data-wait")) return;
      el.removeAttribute("data-wait");
      const delay = Math.min(order, 5) * STEP;
      if (el.matches(".tape")) {
        // the measuring tape rolls out instead of rising
        el.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 1600, easing: EASE });
      } else {
        el.animate([{ opacity: 0, transform: "translateY(32px)" }, { opacity: 1, transform: "none" }], { duration: 900, delay, easing: EASE, fill: "backwards" });
      }
    };

    const seen = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const e of entries) {
          // things already scrolled past (a jump to the footer, say) just become visible
          const passed = e.boundingClientRect.bottom < 0;
          if (!e.isIntersecting && !passed) continue;
          seen.unobserve(e.target);
          if (e.target.matches(ROWS)) [...e.target.children].forEach((c, k) => show(c, k));
          else if (passed) e.target.removeAttribute("data-wait");
          else show(e.target, order++);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    document.querySelectorAll(`${PIECES}, .tape`).forEach((el) => {
      if (!below(el)) return;
      el.setAttribute("data-wait", "");
      seen.observe(el);
    });
    // cards in a sideways strip arrive together, including those off to the right on phones
    document.querySelectorAll(ROWS).forEach((row) => {
      const cards = [...row.children];
      const strip = row.getClientRects().length > 0; // false when the row is only a wrapper (display: contents)
      for (const el of strip ? [row] : cards) {
        if (!below(el)) continue;
        (strip ? cards : [el]).forEach((c) => c.setAttribute("data-wait", ""));
        seen.observe(el);
      }
    });

    return () => {
      seen.disconnect();
      document.querySelectorAll("[data-wait]").forEach((el) => el.removeAttribute("data-wait"));
    };
  }, []);

  return null;
}
