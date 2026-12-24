"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { ON_CHAT, STORE, chatLink, known } from "@/lib/store";
import { ArrowIcon, BagIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";

const P = {
  pink: "/products/rani-pink-sharara-set",
  blue: "/products/royal-blue-sequin-lehenga",
  maroon: "/products/maroon-anarkali-set",
  green: "/products/bottle-green-saree",
  ivory: "/products/ivory-rose-saree",
  gold: "/products/antique-gold-suit-set",
};

type Col = { title: string; links: { label: string; href: string }[] };
type Feature = { label: string; note: string; image: string; href: string; pos?: string };
type NavItem = { label: string; href: string; cta?: string; cols?: Col[]; features?: Feature[] };

const l = (href: string, ...labels: string[]) => labels.map((label) => ({ label, href }));

// Demo menu: categories are placeholders until the store's real catalogue is added.
const NAV: NavItem[] = [
  {
    label: "Lehengas",
    href: P.blue,
    cols: [
      { title: "By Occasion", links: l(P.blue, "Bridal", "Sangeet", "Reception", "Engagement") },
      { title: "By Work", links: l(P.blue, "Sequins", "Beadwork", "Net Dupattas") },
      { title: "By Colour", links: l(P.blue, "Blues", "Reds & Pinks", "Pastels") },
    ],
    features: [
      { label: "Royal Blue", note: "See the lehenga", image: "/images/photos/blue.webp", href: P.blue, pos: "50% 25%" },
      { label: "Rani Pink", note: "See the sharara", image: "/images/photos/pink.webp", href: P.pink, pos: "50% 25%" },
    ],
  },
  {
    label: "Sarees",
    href: P.green,
    cols: [
      { title: "By Style", links: [...l(P.green, "Sequin Borders", "Designer Blouses"), ...l(P.ivory, "Floral Embroidery")] },
      { title: "By Occasion", links: [...l(P.green, "Cocktail", "Wedding Guest"), ...l(P.ivory, "Day Functions")] },
    ],
    features: [
      { label: "Bottle Green", note: "See the saree", image: "/images/photos/green.webp", href: P.green, pos: "50% 20%" },
      { label: "Ivory Rose", note: "See the saree", image: "/images/photos/ivory.webp", href: P.ivory, pos: "50% 20%" },
    ],
  },
  {
    label: "Suits & Shararas",
    cta: "View suits & shararas",
    href: P.pink,
    cols: [
      { title: "By Style", links: [...l(P.pink, "Sharara Sets"), ...l(P.maroon, "Anarkalis"), ...l(P.gold, "Straight Suits")] },
      { title: "By Occasion", links: [...l(P.pink, "Mehendi"), ...l(P.maroon, "Festive"), ...l(P.gold, "Family Functions")] },
    ],
    features: [
      { label: "Maroon Anarkali", note: "See the set", image: "/images/photos/maroon.webp", href: P.maroon, pos: "50% 25%" },
      { label: "Antique Gold", note: "See the set", image: "/images/photos/gold.webp", href: P.gold, pos: "50% 25%" },
    ],
  },
  {
    label: "Made to Measure",
    cta: "Book a fitting",
    href: "/#visit",
    cols: [
      { title: "Custom Orders", links: l("/#visit", "Book a Fitting", "Custom Bridal", "Bring Your Design", "Alterations") },
      { title: "Help", links: l("/#how-it-works", "How It Works", "Stitching Timelines", "Size Guide") },
    ],
    features: [{ label: "Designed with you", note: "Book a fitting", image: "/images/photos/about.webp", href: "/#visit", pos: "50% 30%" }],
  },
  { label: "Our Story", href: "/#story" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Lock page scroll while the mobile menu is open; close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header className="header">
      <div className="header__inner">
        <div className="header__left">
          <button className="header__burger icon-btn" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
          <nav className="mnav" aria-label="Main">
            <ul className="mnav__list">
              {NAV.map((n) => (
                <li key={n.label} className={`mnav__item ${n.cols ? "has-menu" : ""}`}>
                  <Link href={n.href} className="mnav__link">
                    {n.label}
                    {n.cols && (
                      <svg className="mnav__caret" viewBox="0 0 12 12" width="9" height="9" aria-hidden="true">
                        <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </Link>
                  {n.cols && (
                    <div className="mega">
                      <div className="mega__inner">
                        <div className="mega__left">
                        <div className="mega__cols">
                          {n.cols.map((c) => (
                            <div key={c.title} className="mega__col">
                              <p className="mega__title">{c.title}</p>
                              <ul>
                                {c.links.map((x) => (
                                  <li key={x.label}>
                                    <Link href={x.href}>{x.label}</Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                          <Link href={n.href} className="mega__all">
                            {n.cta ?? `View all ${n.label.toLowerCase()}`}
                            <ArrowIcon size={15} />
                          </Link>
                        </div>
                        <div className="mega__features">
                          {n.features?.map((f) => (
                            <Link key={f.label} href={f.href} className="mega__card">
                              <span className="mega__img">
                                <Image src={f.image} alt="" fill sizes="220px" style={{ objectPosition: f.pos }} />
                              </span>
                              <span className="mega__card-label">{f.label}</span>
                              <span className="mega__card-note">{f.note}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Link href="/" className="header__logo" aria-label="Vedas Glam home">
          <Logo tone="wine" size="md" />
        </Link>
        <div className="header__icons">
          <button className="icon-btn" aria-label="Search">
            <SearchIcon />
          </button>
          <button className="icon-btn icon-btn--hide-sm" aria-label="Account">
            <UserIcon />
          </button>
          <button className="icon-btn header__bag" aria-label="Bag, 0 items">
            <BagIcon />
            <span className="header__count">0</span>
          </button>
        </div>
      </div>
    </header>
      <div className={`drawer-overlay ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`drawer ${open ? "is-open" : ""}`} aria-label="Menu" aria-hidden={!open}>
        <div className="drawer__head">
          <Logo tone="wine" size="sm" />
          <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
        </div>
        <nav className="drawer__nav">
          {NAV.map((n) =>
            n.cols ? (
              <details key={n.label} className="drawer__group">
                <summary>{n.label}</summary>
                <div className="drawer__panel">
                  {n.features?.[0] && (
                    <Link href={n.features[0].href} className="drawer__feature" onClick={() => setOpen(false)}>
                      <span className="mega__img">
                        <Image src={n.features[0].image} alt="" fill sizes="300px" style={{ objectPosition: n.features[0].pos }} />
                      </span>
                      <span>{n.features[0].label} →</span>
                    </Link>
                  )}
                  {n.cols.map((c) => (
                    <div key={c.title} className="drawer__col">
                      <p>{c.title}</p>
                      {c.links.map((x) => (
                        <Link key={x.label} href={x.href} onClick={() => setOpen(false)}>
                          {x.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </details>
            ) : (
              <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="drawer__link">
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <div className="drawer__foot">
          {known(STORE.phoneTel) && <a href={`tel:${STORE.phoneTel}`}>Call {STORE.phoneDisplay}</a>}
          <a href={chatLink("Hi Vedas Glam, I'd like to know more about your collection.")} target="_blank" rel="noreferrer">
            {ON_CHAT ? `Chat${ON_CHAT}` : "Find us on Google Maps"}
          </a>
          <p>{STORE.area}</p>
        </div>
      </aside>
    </>
  );
}
