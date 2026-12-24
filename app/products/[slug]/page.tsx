import Link from "next/link";
import { notFound } from "next/navigation";
import ProductBuy from "@/components/ProductBuy";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import Reveal from "@/components/Reveal";
import { ON_CHAT, PRODUCTS, STORE, chatLink, formatPrice, getProduct, known } from "@/lib/store";

// Product pages are all prerendered from generateStaticParams; no instant-shell validation needed.
export const instant = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? `${p.title} | Vedas Glam` : "Vedas Glam" };
}

const FAQ = [
  { q: "Can I get this outfit in my own size?", a: `Yes. Every piece is stitched to order. Choose “Custom” and we’ll take your measurements${ON_CHAT} or at the boutique.` },
  { q: "How long does stitching take?", a: "Most outfits are ready in 2–3 weeks. Bridal orders need a little more time, so please book early in wedding season." },
  { q: "Can I change the colour or the work?", a: "Of course. Tell us what you have in mind and our designer will suggest fabric and colour options." },
  { q: "Do you ship outside Gurugram?", a: "Yes, we ship across India once your outfit is final. Delhi NCR customers are welcome for a trial fitting first." },
];

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const more = PRODUCTS.filter((x) => x.slug !== p.slug).slice(0, 4);

  return (
    <>
      <Reveal key={p.slug} />
      <div className="container pdp">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span>/</span> <Link href="/#categories">{p.category}</Link> <span>/</span> <span>{p.title}</span>
        </nav>
        <div className="pdp__grid">
          <ProductGallery p={p} />
          <div className="pdp__info">
            <p className="eyebrow">{p.category} · Vedas Glam</p>
            <h1 className="pdp__title">{p.title}</h1>
            <p className="pdp__price">
              {formatPrice(p.price)}
              {p.compareAt && <s>{formatPrice(p.compareAt)}</s>}
              {p.price && <small>Inclusive of all taxes</small>}
            </p>
            {STORE.rating && (
              <p className="pdp__rating">
                <span className="stars">★★★★★</span> Rated {STORE.rating.stars} on Google ({STORE.rating.count} reviews)
              </p>
            )}
            <div className="pdp__offer">
              <strong>Trial fitting</strong> Try it on at our boutique in {STORE.area} before it&rsquo;s final.
            </div>
            <ProductBuy p={p} />
            <div className="accordion">
              <details open>
                <summary>Description</summary>
                <p>{p.description}</p>
              </details>
              <details>
                <summary>Details &amp; work</summary>
                <ul>
                  <li>
                    <strong>Colour:</strong> {p.colour}
                  </li>
                  {known(p.fabric) && (
                    <li>
                      <strong>Fabric:</strong> {p.fabric}
                    </li>
                  )}
                  <li>
                    <strong>Work:</strong> {p.work}
                  </li>
                  <li>
                    <strong>Care:</strong> Dry clean only
                  </li>
                </ul>
              </details>
              <details>
                <summary>Stitching, delivery &amp; alterations</summary>
                <p>Made to order in 2–3 weeks. One trial fitting and alterations are included. Ships across India.</p>
              </details>
            </div>
          </div>
        </div>
      </div>

      <section className="faq">
        <div className="container faq__grid">
          <div>
            <p className="eyebrow">Need help?</p>
            <h2 className="faq__title">Frequently asked questions</h2>
            <p className="faq__sub">
              Something else on your mind?{" "}
              <a href={chatLink("Hi Vedas Glam, I have a question about an outfit.")} target="_blank" rel="noreferrer">
                {ON_CHAT ? `Ask us${ON_CHAT}` : "Visit or call the boutique"}
              </a>
              .
            </p>
          </div>
          <div className="accordion">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section__head">
          <h2 className="section__title">You may also like</h2>
        </div>
        <div className="product-grid">
          {more.map((x) => (
            <ProductCard key={x.slug} p={x} />
          ))}
        </div>
      </section>
    </>
  );
}
