"use client";

import { useEffect } from "react";

/**
 * Gives every <details> dropdown on the site a smooth open/close:
 * the height slides and the content fades, instead of snapping.
 * Mounted once in the layout; works for any <details> added later too.
 */
export default function SmoothDetails() {
  useEffect(() => {
    const EASE = "cubic-bezier(.25,1,.5,1)";
    const onClick = (e: MouseEvent) => {
      const summary = (e.target as Element | null)?.closest("summary");
      const d = summary?.parentElement;
      if (!summary || !(d instanceof HTMLDetailsElement)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (d.dataset.animating) return;

      const opening = !d.open;
      // measure both heights without painting in between
      const closedH = (() => { const o = d.open; d.open = false; const h = d.offsetHeight; d.open = o; return h; })();
      d.open = true;
      const openH = d.offsetHeight;

      const from = opening ? closedH : openH;
      const to = opening ? openH : closedH;
      const duration = Math.min(520, Math.max(260, Math.abs(openH - closedH) * 0.9));
      d.dataset.animating = "1";
      d.style.overflow = "hidden";

      const content = [...d.children].filter((c) => c !== summary) as HTMLElement[];
      content.forEach((c) =>
        c.animate(
          opening ? [{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }] : [{ opacity: 1 }, { opacity: 0 }],
          { duration: opening ? duration : duration * 0.6, easing: EASE, fill: "none" },
        ),
      );

      const a = d.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration, easing: EASE });
      a.onfinish = a.oncancel = () => {
        if (!opening) d.open = false;
        d.style.overflow = "";
        delete d.dataset.animating;
      };
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
