type Props = { tone?: "wine" | "cream"; size?: "sm" | "md" | "lg"; stacked?: boolean };

/**
 * The VG monogram from the boutique's logo, with the name set beside it (or under it, when stacked).
 * The monogram is the logo artwork itself; the name is live text in Cinzel so it stays sharp at every size.
 */
export default function Logo({ tone = "wine", size = "md", stacked = false }: Props) {
  return (
    <span className={`logo logo--${size} logo--${tone}${stacked ? " logo--stacked" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/logo/vg-${tone}.webp`} alt="" width={700} height={547} className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">Vedas Glam</span>
        <span className="logo__sub">&amp; Designer Boutique</span>
      </span>
    </span>
  );
}
