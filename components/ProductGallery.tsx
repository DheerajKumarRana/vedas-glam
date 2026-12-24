import Image from "next/image";
import type { Product } from "@/lib/store";

/** One full photo with the close-ups beneath it, so the handwork is visible without clicking. */
export default function ProductGallery({ p }: { p: Product }) {
  return (
    <div className="gallery">
      <figure className="gallery__main">
        <Image src={p.image} alt={p.title} fill preload quality={90} sizes="(max-width: 1000px) 100vw, 560px" />
        {p.badge && <span className="pcard__badge">{p.badge}</span>}
      </figure>
      {p.details.map((d) => (
        <figure key={d.label} className="gallery__detail">
          <div>
            <Image src={d.image} alt={`${p.title}: ${d.label.toLowerCase()}`} fill quality={90} sizes="(max-width: 1000px) 50vw, 280px" />
          </div>
          <figcaption>{d.label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
