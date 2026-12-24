import Link from "next/link";
import Logo from "./Logo";
import FooterCol from "./FooterCol";
import { INSTAGRAM, STORE, PRODUCTS, known } from "@/lib/store";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo tone="cream" size="lg" stacked />
          <p>
            Designer lehengas, sarees, shararas and suits, chosen and stitched to fit you at our boutique in {STORE.area}.
          </p>
          <form className="footer__news" action="#">
            <input type="email" placeholder="Your email for new arrivals" aria-label="Email" />
            <button type="button">Join</button>
          </form>
        </div>
        <FooterCol title="Shop">
          <ul>
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </FooterCol>
        <FooterCol title="Help">
          <ul>
            <li>Custom sizing</li>
            <li>Alterations &amp; fittings</li>
            <li>Shipping &amp; delivery</li>
            <li>Returns &amp; exchanges</li>
          </ul>
        </FooterCol>
        <FooterCol title="Visit the boutique">
          <ul className="footer__contact">
            <li>
              {known(STORE.address.line1) && (
                <>
                  {STORE.address.line1}
                  <br />
                </>
              )}
              {STORE.address.line2}
            </li>
            {known(STORE.phoneTel) && (
              <li>
                <a href={`tel:${STORE.phoneTel}`}>{STORE.phoneDisplay}</a>
              </li>
            )}
            {INSTAGRAM && (
              <li>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                  @{STORE.instagram}
                </a>
              </li>
            )}
            <li>
              <a href={STORE.mapsLink} target="_blank" rel="noreferrer">
                Directions on Google Maps
              </a>
            </li>
            {known(STORE.email) && <li>{STORE.email}</li>}
            {known(STORE.hours) && <li>Open: {STORE.hours}</li>}
          </ul>
        </FooterCol>
      </div>
      <div className="container footer__bottom">
        <span>© 2026 {STORE.fullName}. All rights reserved.</span>
        <span>{STORE.area}</span>
      </div>
    </footer>
  );
}
