// All store details in one place, so they are easy to change after meeting the owner.
// Anything written as "[...]" is still to be confirmed and stays hidden on the site until it is filled in.
export const STORE = {
  name: "Vedas Glam",
  fullName: "Vedas Glam & Designer Boutique",
  owner: "[Owner name]",
  /** without the @, e.g. "vedasglam". Once added, the chat buttons open Instagram (until a WhatsApp number is added). */
  instagram: "[Instagram handle]",
  phoneDisplay: "[Phone number]",
  phoneTel: "[+91XXXXXXXXXX]",
  /** digits only with the country code, e.g. "919812345678". Once added, every chat button moves to WhatsApp. */
  whatsapp: "[WhatsApp number]",
  area: "Gurugram",
  address: {
    line1: "[Shop number and street]",
    line2: "Gurugram, Haryana",
  },
  hours: "[Store timings]",
  email: "[Store email]",
  /** Google rating, e.g. { stars: 4.9, count: 120 }. The link goes to the Google Maps listing below. */
  rating: null as null | { stars: number; count: number },
  /** the boutique's own Google Maps listing and pin */
  mapsLink: "https://maps.google.com/?cid=15141875730340030654",
  mapEmbed: "https://maps.google.com/maps?q=28.4263375,77.0865064&z=16&output=embed",
};

export const known = (v: string) => !v.trim().startsWith("[");

export const INSTAGRAM = known(STORE.instagram) ? `https://www.instagram.com/${STORE.instagram}/` : null;

/** Where the chat buttons lead. Until WhatsApp or Instagram is added, they open the Google Maps listing (call, directions). */
export const CHAT: "WhatsApp" | "Instagram" | null = known(STORE.whatsapp) ? "WhatsApp" : INSTAGRAM ? "Instagram" : null;
/** " on WhatsApp", " on Instagram", or nothing, for the end of a sentence or a button */
export const ON_CHAT = CHAT ? ` on ${CHAT}` : "";
export const CHAT_KEY = CHAT ? CHAT.toLowerCase() : "maps";

/** Opens a chat with the boutique. WhatsApp starts with the message filled in; Instagram opens an empty one. */
export function chatLink(text: string) {
  if (CHAT === "WhatsApp") return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;
  if (CHAT === "Instagram") return `https://ig.me/m/${STORE.instagram}`;
  return STORE.mapsLink;
}

export type Product = {
  slug: string;
  title: string;
  /** short name for small cards, so it never gets cut off */
  short: string;
  category: "Lehengas" | "Shararas" | "Suits" | "Sarees";
  /** leave out to show "Price on request" */
  price?: number;
  compareAt?: number;
  image: string;
  badge?: string;
  colour: string;
  fabric: string;
  work: string;
  description: string;
  /** two more photos under the main one on the product page */
  details: { label: string; image: string }[];
};

const photo = (n: string) => `/images/photos/${n}.webp`;

// Names and descriptions are written from the boutique's Google Maps photos; fabrics and prices still to come from the store.
export const PRODUCTS: Product[] = [
  {
    slug: "rani-pink-sharara-set",
    title: "Rani Pink Sharara Set",
    short: "Rani Pink",
    category: "Shararas",
    image: photo("pink"),
    colour: "Rani pink",
    fabric: "[Fabric]",
    work: "Zari and sequin embroidery on the kurta hem, bootis all over the sharara",
    description:
      "A strappy rani pink kurta with a deep embroidered border at the hem, over a flared sharara scattered with small bootis. The back laces up, and it comes with a matching dupatta.",
    details: [
      { label: "Embroidered hem", image: photo("pink-hem") },
      { label: "Laced back", image: photo("pink-back") },
    ],
  },
  {
    slug: "royal-blue-sequin-lehenga",
    title: "Royal Blue Sequin Lehenga",
    short: "Royal Blue",
    category: "Lehengas",
    image: photo("blue"),
    colour: "Royal blue",
    fabric: "[Fabric]",
    work: "Sequins all over, with a beaded fringe at the blouse",
    description:
      "A full lehenga worked in sequins from waist to hem, with a wrap-front blouse finished in a beaded fringe. The sheer dupatta carries lines of sequins to match.",
    details: [
      { label: "Beaded blouse", image: photo("blue-blouse") },
      { label: "Sequinned skirt", image: photo("blue-skirt") },
    ],
  },
  {
    slug: "maroon-anarkali-set",
    title: "Maroon Anarkali Set",
    short: "Maroon Anarkali",
    category: "Suits",
    image: photo("maroon"),
    colour: "Maroon",
    fabric: "[Fabric]",
    work: "Zardozi border at the hem, scalloped embroidered dupatta",
    description:
      "A floor-length maroon anarkali with small bootis and a wide embroidered border at the flare. The sheer dupatta is edged all round with a scalloped, embroidered trim.",
    details: [
      { label: "Embroidered border", image: photo("maroon-hem") },
      { label: "Scalloped dupatta", image: photo("maroon-dupatta") },
    ],
  },
  {
    slug: "bottle-green-saree",
    title: "Bottle Green Saree",
    short: "Bottle Green",
    category: "Sarees",
    image: photo("green"),
    colour: "Bottle green and gold",
    fabric: "[Fabric]",
    work: "Gold bootis, a sequinned border and a gold sequin blouse",
    description:
      "A sheer bottle green saree with gold bootis and a fine sequinned border, worn with a sleeveless blouse covered in gold sequins.",
    details: [
      { label: "Sequin blouse", image: photo("green-blouse") },
      { label: "Border and bootis", image: photo("green-border") },
    ],
  },
  {
    slug: "ivory-rose-saree",
    title: "Ivory Rose Saree",
    short: "Ivory Rose",
    category: "Sarees",
    image: photo("ivory"),
    colour: "Ivory with red roses",
    fabric: "[Fabric]",
    work: "Red rose embroidery along the border and the blouse",
    description:
      "A soft ivory saree with clusters of red roses climbing the border and the pallu, and a blouse embroidered to match.",
    details: [
      { label: "Rose border", image: photo("ivory-border") },
      { label: "Blouse", image: photo("ivory-blouse") },
    ],
  },
  {
    slug: "antique-gold-suit-set",
    title: "Antique Gold Suit Set",
    short: "Antique Gold",
    category: "Suits",
    image: photo("gold"),
    colour: "Antique gold and bronze",
    fabric: "[Fabric]",
    work: "Embroidered kurta, tissue dupatta with a tasselled edge",
    description:
      "A long embroidered kurta in bronze and antique gold, with a shimmering tissue dupatta finished in tassels. Made for festive evenings and family functions.",
    details: [
      { label: "Dupatta and tassels", image: photo("gold-dupatta") },
      { label: "Kurta", image: photo("gold-top") },
    ],
  },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Custom"];

export function formatPrice(n?: number) {
  return n ? "₹" + n.toLocaleString("en-IN") : "Price on request";
}

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
