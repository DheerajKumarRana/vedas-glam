"use client";

import { useState } from "react";
import { CHAT, CHAT_KEY, ON_CHAT, SIZES, STORE, chatLink, formatPrice, type Product } from "@/lib/store";
import { ChatIcon } from "./Icons";

export default function ProductBuy({ p }: { p: Product }) {
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const msg = `Hi Vedas Glam, I'd like to order the ${p.title}${p.price ? ` (${formatPrice(p.price)})` : ""}${size ? `, size ${size}` : ""}, quantity ${qty}.`;

  return (
    <div className="buy">
      <div className="buy__row">
        <span className="buy__label">
          Size{size ? `: ${size}` : ""}
        </span>
        <span className="buy__hint">Size guide</span>
      </div>
      <div className="buy__sizes" role="radiogroup" aria-label="Size">
        {SIZES.map((s) => (
          <button key={s} role="radio" aria-checked={size === s} className={size === s ? "is-active" : ""} onClick={() => setSize(s)}>
            {s}
          </button>
        ))}
      </div>
      {size === "Custom" && <p className="buy__note">We&rsquo;ll take your measurements{ON_CHAT} or at a fitting in the boutique.</p>}

      <div className="buy__actions">
        <div className="qty" aria-label="Quantity">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
        </div>
        <button
          className="btn btn--dark btn--wide"
          onClick={() => {
            setAdded(true);
            setTimeout(() => setAdded(false), 2500);
          }}
        >
          {added ? "Added to bag ✓" : "Add to bag"}
        </button>
      </div>
      <a className={`btn btn--${CHAT_KEY} btn--block`} href={chatLink(msg)} target="_blank" rel="noreferrer">
        {CHAT ? `Order on ${CHAT}` : "Visit the boutique to order"}
      </a>
      {CHAT && (
        <a className="btn btn--outline btn--block" href={chatLink(`Hi Vedas Glam, I'd like to book a trial fitting for the ${p.title}.`)} target="_blank" rel="noreferrer">
          Book a trial fitting at the boutique
        </a>
      )}

      {/* Phone-only sticky bar, like the Tikuli theme's mobile add-to-cart */}
      <div className="buybar">
        <div className="buybar__price">
          <strong>{formatPrice(p.price)}</strong>
          <span>{size ? `Size ${size}` : "Select size above"}</span>
        </div>
        <button
          className="btn btn--dark"
          onClick={() => {
            setAdded(true);
            setTimeout(() => setAdded(false), 2500);
          }}
        >
          {added ? "Added ✓" : "Add to bag"}
        </button>
        <a className={`buybar__wa buybar__wa--${CHAT_KEY}`} href={chatLink(msg)} target="_blank" rel="noreferrer" aria-label={CHAT ? `Order on ${CHAT}` : "Find the boutique on Google Maps"}>
          <ChatIcon size={24} />
        </a>
      </div>

      <ul className="buy__perks">
        <li>Stitched to your measurements</li>
        <li>Trial fitting at our boutique in {STORE.area}</li>
        <li>Ships across India</li>
      </ul>
    </div>
  );
}
