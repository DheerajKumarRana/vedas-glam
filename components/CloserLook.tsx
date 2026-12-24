import Image from "next/image";
import Link from "next/link";
import { formatPrice, getProduct } from "@/lib/store";

type Clip = { slug: string; technique: string; tilt: { src: string; width: number; height: number } };

const tilt = (n: string, width: number, height: number) => ({ src: `/images/photos/tilt-${n}.webp`, width, height });

/** A tall close-up of each outfit that travels slowly from hem to neckline. */
const CLIPS: Clip[] = [
  { slug: "rani-pink-sharara-set", technique: "Zari at the hem", tilt: tilt("pink", 630, 1897) },
  { slug: "royal-blue-sequin-lehenga", technique: "Sequins all over", tilt: tilt("blue", 630, 1858) },
  { slug: "maroon-anarkali-set", technique: "Zardozi border", tilt: tilt("maroon", 630, 2040) },
  { slug: "bottle-green-saree", technique: "Sequinned border", tilt: tilt("green", 493, 1162) },
  { slug: "ivory-rose-saree", technique: "Rose embroidery", tilt: tilt("ivory", 478, 1100) },
];

export default function CloserLook() {
  return (
    <ul className="closer">
      {CLIPS.map((c) => {
        const p = getProduct(c.slug)!;
        return (
          <li key={p.slug} className="clip">
            <Link href={`/products/${p.slug}`} className="clip__frame" aria-label={`${p.title}, ${formatPrice(p.price)}`}>
              <Image {...c.tilt} alt={`${p.work}, seen up close`} quality={90} sizes="(max-width: 700px) 62vw, 260px" />
              <span className="clip__label">
                <span className="clip__thumb">
                  <Image src={p.image} alt="" fill sizes="44px" />
                </span>
                <span>
                  <b>{c.technique}</b>
                  {p.title}
                </span>
              </span>
            </Link>
            <Link href={`/products/${p.slug}`} className="clip__buy" tabIndex={-1} aria-hidden="true">
              <span>See it</span>
              <span>{formatPrice(p.price)}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
