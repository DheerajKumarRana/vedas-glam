import Image from "next/image";
import Link from "next/link";
import { formatPrice, SIZES, type Product } from "@/lib/store";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="pcard">
      <Link href={`/products/${p.slug}`} className="pcard__media">
        <Image
          src={p.image}
          alt={p.title}
          fill
          quality={90}
          sizes="(max-width: 700px) 46vw, 320px"
          className="pcard__img"
        />
        {p.badge && <span className="pcard__badge">{p.badge}</span>}
        <div className="pcard__sizes" aria-hidden="true">
          {SIZES.slice(0, 6).map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </Link>
      <div className="pcard__info">
        <h3 className="pcard__title">
          <Link href={`/products/${p.slug}`}>{p.title}</Link>
        </h3>
        <p className="pcard__price">
          {formatPrice(p.price)}
          {p.compareAt && <s>{formatPrice(p.compareAt)}</s>}
        </p>
      </div>
    </article>
  );
}
