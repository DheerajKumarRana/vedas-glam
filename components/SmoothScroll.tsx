"use client";

import { useEffect } from "react";

const SPEED = 0.65; // how far one turn of the wheel goes: 1 is the browser's own speed, lower is slower
const GLIDE = 6.5; // how quickly the page settles: lower is a longer, softer glide

/**
 * Slows the mouse wheel a little and lets the page glide to a stop. Only the wheel is touched: phones,
 * the scrollbar, the keyboard and links keep the browser's own scrolling. Off for people who prefer less motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = 0;
    let at = 0;
    let target = 0;
    const max = () => document.documentElement.scrollHeight - window.innerHeight;
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const step = (now: number) => {
      // something else moved the page (a link, the scrollbar): let it have control
      if (Math.abs(window.scrollY - at) > 4) return stop();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      at += (target - at) * (1 - Math.exp(-GLIDE * dt));
      const done = Math.abs(target - at) < 0.5;
      if (done) at = target;
      window.scrollTo({ top: at, behavior: "instant" });
      frame = done ? 0 : requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      // leave zooming, sideways scrolling and the locked page behind the phone menu alone
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || document.body.style.overflow === "hidden") return;
      // and anything that scrolls on its own
      for (let el = e.target as Element | null; el && el !== document.body; el = el.parentElement) {
        if (el.scrollHeight > el.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return;
      }
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (!frame) {
        at = target = window.scrollY;
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
      target = Math.max(0, Math.min(max(), target + e.deltaY * unit * SPEED));
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
