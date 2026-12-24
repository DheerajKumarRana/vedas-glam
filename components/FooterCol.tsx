"use client";

import { useState, type ReactNode } from "react";

/** A footer column: always open on desktop, tap to slide open on phones. */
export default function FooterCol({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`footer__col ${open ? "is-open" : ""}`}>
      <button className="footer__title" aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}
      </button>
      <div className="footer__body">
        <div>{children}</div>
      </div>
    </div>
  );
}
