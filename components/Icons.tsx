import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { CHAT } from "@/lib/store";

/* Thin outline icons in the style of Shopify's storefront themes: 24px grid, one line weight. */
type P = { size?: number };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const SearchIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}>
    <circle cx="10.5" cy="10.5" r="6.75" />
    <path d="m15.4 15.4 5.1 5.1" />
  </svg>
);

export const UserIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}>
    <circle cx="12" cy="7.75" r="4" />
    <path d="M4.5 20.5c0-3.7 3.2-5.9 7.5-5.9s7.5 2.2 7.5 5.9Z" />
  </svg>
);

export const ArrowIcon = ({ size = 18 }: P) => (
  <svg {...base(size)}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const BagIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}>
    <path d="M5 7.75h14v10.5a2.25 2.25 0 0 1-2.25 2.25h-9.5A2.25 2.25 0 0 1 5 18.25Z" />
    <path d="M8.6 10.5V6.9a3.4 3.4 0 0 1 6.8 0v3.6" />
  </svg>
);

export const MenuIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}>
    <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
  </svg>
);

export const CloseIcon = ({ size = 24 }: P) => (
  <svg {...base(size)}>
    <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />
  </svg>
);

/** WhatsApp's or Instagram's own mark, whichever the chat buttons open (from Font Awesome Free); a map pin until either is added. */
export const ChatIcon = ({ size = 19 }: P) => {
  if (!CHAT)
    return (
      <svg {...base(size)} strokeWidth={1.6}>
        <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
        <circle cx="12" cy="10" r="2.4" />
      </svg>
    );
  const [w, h, , , d] = (CHAT === "WhatsApp" ? faWhatsapp : faInstagram).icon;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} height={size} width={(size * w) / h} fill="currentColor" aria-hidden="true">
      <path d={d as string} />
    </svg>
  );
};

/* ---------- Facts band: same thin line as the header icons, drawn on a 32px grid ---------- */
const fact = { width: 38, height: 38, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const TapeIcon = () => (
  <svg {...fact}>
    <circle cx="12" cy="13" r="8.5" />
    <circle cx="12" cy="13" r="3" />
    <path d="M3.5 13v9.3c0 2.6 2 4.7 4.5 4.7h20.5v-5.5H12" />
    <path d="M13 27v-2.4M17 27v-2.4M21 27v-2.4M25 27v-2.4" />
  </svg>
);

export const DressFormIcon = () => (
  <svg {...fact}>
    <path d="M13.3 3.5h5.4v3c0 1.6 3.9 1.9 5.3 4-.2 3.1-2.6 4.4-2.6 7 0 2.1 1.6 3.6 2.1 6h-15c.5-2.4 2.1-3.9 2.1-6 0-2.6-2.4-3.9-2.6-7 1.4-2.1 5.3-2.4 5.3-4z" />
    <path d="M10.7 17.5h10.6M16 23.5v5M11.5 28.5h9" />
  </svg>
);

export const TruckIcon = () => (
  <svg {...fact}>
    <path d="M6.2 23H3V8h16v15h-7.4M19 13h5.4l4.6 5v5h-3.2M19 23h1.6" />
    <circle cx="8.9" cy="23.4" r="2.7" />
    <circle cx="23.2" cy="23.4" r="2.7" />
  </svg>
);

export const ReviewIcon = () => (
  <svg {...fact}>
    <path d="M4 4.5h24v18H15.5L9.5 28v-5.5H4z" />
    <path d="M16.0 8.4L17.4 11.9L21.1 12.1L18.2 14.5L19.2 18.2L16.0 16.1L12.8 18.2L13.8 14.5L10.9 12.1L14.6 11.9z" fill="currentColor" />
  </svg>
);

export const NeedleIcon = () => (
  <svg {...fact}>
    <path d="M28 4 12.2 19.8M28 4l-3.2 7.2-9.6 9.6M28 4l-7.2 3.2-9.6 9.6" />
    <path d="M11.2 16.8c-1.500 1.500-1.800 3.300-1 4.100s2.600.5 4.100-1" />
    <path d="M10.600 20.900C6 24 3.500 22.500 4 19.500s5-3.500 7 .5 1 8-3 8c4 1 9-2 13-2 3 0 4.500 1 6.500 2" />
  </svg>
);
