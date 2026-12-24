import Image from "next/image";
import Link from "next/link";
import CloserLook from "@/components/CloserLook";
import CustomerLooks from "@/components/CustomerLooks";
import HeroSlider from "@/components/HeroSlider";
import MeasuringTape from "@/components/MeasuringTape";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { DressFormIcon, NeedleIcon, ReviewIcon, TapeIcon, TruckIcon } from "@/components/Icons";
import { CHAT, INSTAGRAM, ON_CHAT, PRODUCTS, STORE, chatLink, known } from "@/lib/store";

const FACTS = [
  { icon: TapeIcon, title: "Stitched to your measurements", text: "Not a size chart" },
  { icon: DressFormIcon, title: "Trial fitting included", text: "With alterations, at the boutique" },
  { icon: TruckIcon, title: "Ships across India", text: "Once your outfit is final" },
  STORE.rating
    ? { icon: ReviewIcon, title: `${STORE.rating.stars} on Google`, text: `From ${STORE.rating.count} reviews` }
    : { icon: NeedleIcon, title: "Designer pieces", text: "Embroidered and finished by hand" },
];

const CATEGORIES = [
  { label: "Lehengas", image: "/images/photos/cat-lehenga.webp", href: "/products/royal-blue-sequin-lehenga" },
  { label: "Sharara sets", image: "/images/photos/cat-sharara.webp", href: "/products/rani-pink-sharara-set" },
  { label: "Anarkali & suits", image: "/images/photos/cat-anarkali.webp", href: "/products/maroon-anarkali-set" },
  { label: "Sarees", image: "/images/photos/cat-saree.webp", href: "/products/bottle-green-saree" },
];

const STEPS = [
  { title: "Bring the idea", text: "A photo, a sketch or just a colour. Or pick a design from the rail." },
  { title: "Get measured", text: `We take your measurements at the boutique, or guide you through it${ON_CHAT}.` },
  { title: "Come for a trial", text: "Try it on before it's final. We adjust until it sits right." },
  { title: "Wear it", text: "Most outfits are ready in 2 to 3 weeks. Bridal takes a little longer." },
];

export default function Home() {
  return (
    <>
      <Reveal />
      <HeroSlider />

      <section className="cats container" id="categories">
        <div className="cats__intro">
          <h2 className="section__title">What are you shopping for?</h2>
          <p>Start with a shape. The colour, fabric and work can all be changed.</p>
        </div>
        <div className="cats__list">
          {CATEGORIES.map((c) => (
            <Link key={c.label} href={c.href} className="cat">
              <span className="cat__img">
                <Image src={c.image} alt="" fill quality={90} sizes="(max-width: 700px) 46vw, 210px" />
              </span>
              <span className="cat__label">{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container" id="most-loved">
        <div className="section__head" id="new-arrivals">
          <h2 className="section__title">The festive rail</h2>
        </div>
        <div className="rail">
          {/* three products on wide screens; on phones a swipeable row with all of them */}
          <div className="rail__products">
            {PRODUCTS.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          <div className="rail__side">
            <a
              className="rail__tile"
              href={chatLink("Hi Vedas Glam, I like one of the outfits on your website. Can you make it in another colour?")}
              target="_blank"
              rel="noreferrer"
            >
              <span>Love the design, not the colour?</span>
              <b>Ask for yours &rarr;</b>
            </a>
            <div className="rail__mini">
              <Image src="/images/photos/mini-red.webp" alt="A customer in a red embroidered kurta set" fill sizes="(max-width: 700px) 46vw, 160px" />
            </div>
            <div className="rail__mini">
              <Image src="/images/photos/mini-gold.webp" alt="A customer in an antique gold suit with a tasselled dupatta" fill sizes="(max-width: 700px) 46vw, 160px" />
            </div>
          </div>
        </div>
      </section>

      <section className="promos container">
        <div className="promo promo--bridal">
          <div className="promo__img">
            <Image src="/images/photos/promo-haldi.webp" alt="A bride at her haldi in a purple printed lehenga" fill quality={90} sizes="(max-width: 700px) 100vw, 340px" />
          </div>
          <div className="promo__copy">
            <h2>Getting married this season?</h2>
            <p>Bridal orders need more time than the rest. Come in early and we&rsquo;ll plan the fabric, the work and the fittings around your dates, from haldi to the reception.</p>
            <a className="btn btn--cream" href={chatLink("Hi Vedas Glam, I'm getting married and would like to book a bridal appointment.")} target="_blank" rel="noreferrer">
              Book a bridal appointment
            </a>
          </div>
        </div>
        <div className="promo promo--idea">
          <div className="promo__copy">
            <h2>Saved a photo you love?</h2>
            <p>Send it to us{ON_CHAT}. We&rsquo;ll tell you what it takes to make it, and what it will cost.</p>
            <a className="btn btn--outline" href={chatLink("Hi Vedas Glam, I have a design in mind. Sending you a photo.")} target="_blank" rel="noreferrer">
              Send your idea
            </a>
          </div>
        </div>
      </section>

      <section className="process" id="how-it-works">
        <div className="container">
          <h2 className="section__title">How made to measure works</h2>
        </div>
        <MeasuringTape />
        <ol className="container process__steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band" aria-label="Why shop at Vedas Glam">
        <ul className="facts container">
          {FACTS.map((f) => (
            <li key={f.title}>
              <f.icon />
              <div>
                <strong>{f.title}</strong>
                <span>{f.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="container closer-look" id="handwork">
        <div className="section__head">
          <h2 className="section__title">Look closer at the handwork</h2>
        </div>
        <CloserLook />
      </section>

      <section className="customers">
        <div className="container customers__head">
          <h2 className="section__title">Seen in Vedas Glam</h2>
          {STORE.rating ? (
            <a href={STORE.mapsLink} target="_blank" rel="noreferrer">
              <span className="stars" aria-hidden="true">★★★★★</span> {STORE.rating.stars} from {STORE.rating.count} Google reviews
            </a>
          ) : INSTAGRAM ? (
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">
              More on Instagram, @{STORE.instagram}
            </a>
          ) : (
            <a href={STORE.mapsLink} target="_blank" rel="noreferrer">
              See more photos on Google Maps
            </a>
          )}
        </div>
        <CustomerLooks />
      </section>

      <section className="about container" id="story">
        <div className="about__photo">
          <Image src="/images/photos/about.webp" alt="Inside Vedas Glam: an ivory rose saree in the boutique's lounge" fill quality={90} sizes="(max-width: 700px) 58vw, 530px" />
        </div>
        <div className="about__card">
          <h2 className="section__title">The story of Vedas Glam</h2>
          {known(STORE.owner) && <p className="about__owner">{STORE.owner}, founder</p>}
          <p>
            Vedas Glam is a designer boutique in {STORE.area}, with rails of lehengas, sarees, shararas and suits to try on. Embroidery,
            sequins and zari are finished by hand, and any piece can be made again in your colour.
          </p>
          <p>Nothing is stitched until we have your idea and your measurements. Then you try it on, and we adjust it before it&rsquo;s final.</p>
          <a className="about__link" href={chatLink("Hi Vedas Glam, I'd like to talk about an outfit.")} target="_blank" rel="noreferrer">
            Tell us your idea
          </a>
        </div>
        <div className="about__reel">
          <Image src="/images/photos/about-racks.webp" alt="Rails of dupattas and suits at Vedas Glam" fill sizes="(max-width: 700px) 40vw, 300px" />
        </div>
      </section>

      <section className="visit container" id="visit">
        <div className="visit__copy">
          <h2 className="section__title">Come in for a fitting</h2>
          <address className="visit__address">
            {STORE.fullName}
            <br />
            {known(STORE.address.line1) && (
              <>
                {STORE.address.line1}
                <br />
              </>
            )}
            {STORE.address.line2}
          </address>
          {known(STORE.phoneTel) ? (
            <p>
              <a className="visit__phone" href={`tel:${STORE.phoneTel}`}>
                {STORE.phoneDisplay}
              </a>
            </p>
          ) : (
            INSTAGRAM && (
              <p>
                <a className="visit__phone" href={INSTAGRAM} target="_blank" rel="noreferrer">
                  @{STORE.instagram}
                </a>
              </p>
            )
          )}
          {!known(STORE.address.line1) && <p className="visit__note">Find us on the map, or message us for a fitting time that suits you.</p>}
          {known(STORE.hours) && <p>Open {STORE.hours}</p>}
          <div className="visit__ctas">
            {CHAT && (
              <a className="btn btn--dark" href={chatLink("Hi Vedas Glam, I'd like to book a fitting appointment.")} target="_blank" rel="noreferrer">
                Book on {CHAT}
              </a>
            )}
            <a className={`btn ${CHAT ? "btn--outline" : "btn--dark"}`} href={STORE.mapsLink} target="_blank" rel="noreferrer">
              Get directions
            </a>
          </div>
          {STORE.rating && (
            <a className="visit__rating" href={STORE.mapsLink} target="_blank" rel="noreferrer">
              <b>{STORE.rating.stars}</b>
              <span>
                <span className="stars" aria-hidden="true">★★★★★</span>
                Read our {STORE.rating.count} Google reviews
              </span>
            </a>
          )}
        </div>
        <div className="visit__media">
          <div className="visit__photo">
            <Image src="/images/photos/studio.webp" alt="Maroon anarkali in the Vedas Glam boutique, with outfits hanging behind" fill quality={90} sizes="(max-width: 700px) 40vw, 250px" />
          </div>
          <div className="visit__map">
            <iframe title="Vedas Glam & Designer Boutique on Google Maps" src={STORE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
