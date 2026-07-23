export const site = {
  name: "PinkBarbiesDoll Hair Braiding",
  shortName: "PinkBarbiesDoll",
  // No business phone line yet — Facebook Messenger is the primary booking channel.
  facebookUrl: "#", // placeholder — swap in the real Facebook page URL
  email: "info@pinkbarbiesdollbraids.com", // placeholder — confirm with client
  address: "Albany, GA",
  mapsHref: "https://maps.google.com/?q=Albany,+GA",
  hours: "By appointment — message us and we'll find a time that works for you",
  tagline: "Albany's hair braiding studio — box braids, knotless, cornrows & kids' styles, styled with care.",
  serving: "Hair braiding & styling for Albany & Dougherty County",
  city: "Albany",
  region: "Dougherty County", // broader service region, used in narrative copy
  license: "", // not applicable for this business — leave blank

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Braids · Styling · Beauty", // only shown in wordmark mode
  },

  // ── Header pink strip ─────────────────────────────────────────────────
  headerTag: "Albany's hair braiding studio — message us to book",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A hair braiding studio serving Albany and Dougherty County — box braids, knotless braids, cornrows, kids' styles, braid styling & updos, and extension installs, styled with care by hands that know braids.",
  footerVisitLine: "Appointments by booking — message us on Facebook",
  footerAreaSuffix: "and surrounding Southwest Georgia communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for your next style?",
  ctaHeadingAccent: "Message us to book.",
  ctaSub:
    "Send us a message on Facebook with the style you have in mind, and we'll help you find the perfect appointment time.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "sparkles" as "sparkles" | "heart" | "scissors" | "crown",
    greeting: "Hey there! 👋 Welcome to PinkBarbiesDoll Hair Braiding. What can we help you with?",
    quick: [
      { key: "book", label: "💇🏽‍♀️ Book an appointment" },
      { key: "style", label: "✨ Ask about a style" },
      { key: "kids", label: "👧🏽 Kids' braiding" },
      { key: "visit", label: "📍 Location & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      book: "Book an appointment",
      style: "Ask about a style",
      kids: "Kids' braiding",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what style are you thinking of, and do you have a date in mind?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "PinkBarbiesDoll Hair Braiding | Box Braids, Knotless & Cornrows in Albany, GA",
      description:
        "PinkBarbiesDoll Hair Braiding is Albany, GA's hair braiding studio: box braids, knotless braids, cornrows, kids' braiding, braid styling & updos, and hair extension installs. Message us on Facebook to book.",
      keywords: [
        "hair braiding Albany GA",
        "box braids Albany GA",
        "knotless braids Albany",
        "cornrows Albany GA",
        "kids hair braiding Albany",
        "braid styling Dougherty County",
        "hair extensions Albany GA",
        "braiding studio Albany",
      ],
    },
    services: {
      title: "Services | PinkBarbiesDoll Hair Braiding — Albany, GA",
      description:
        "Box braids, knotless braids, cornrows, kids' braiding, braid styling & updos, and hair extension installs — PinkBarbiesDoll Hair Braiding in Albany, GA. Message us on Facebook to book.",
    },
    contact: {
      title: "Contact | PinkBarbiesDoll Hair Braiding — Albany, GA",
      description:
        "Message PinkBarbiesDoll Hair Braiding on Facebook to book your next appointment in Albany, GA, or send us the style you're dreaming of through the form below.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Albany,+GA", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Box Braids",
  "Knotless Braids",
  "Cornrows",
  "Kids' Braiding",
  "Braid Styling & Updos",
  "Hair Extensions & Installs",
  "Something Else",
];
export const contactFormButtonLabel = "Send My Booking Request";

// Icon strip directly under the hero — quick taste of the core styles
export const serviceStrip = [
  { label: "Box & Knotless Braids", icon: "sparkles" },
  { label: "Cornrows & Kids' Styles", icon: "smile" },
  { label: "Braid Styling & Updos", icon: "crown" },
  { label: "Hair Extensions", icon: "gem" },
];

// "Tired of…" pain points — styling frustrations real clients feel
export const painPoints = [
  "Messaging three braiders and hearing nothing back",
  "A quoted price that changes once you're already in the chair",
  "Waiting hours past your appointment time",
  "Braids that loosen or frizz out within a week",
  "Trying to find someone who's gentle with kids' hair",
  "A style that looks nothing like the photo you sent",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "scissors",
    title: "Skilled, Steady Hands",
    desc: "Every style is parted, sectioned and braided with care by someone who braids every single day — not rushed, not sloppy.",
  },
  {
    icon: "heart",
    title: "Booked Time, No Surprises",
    desc: "You'll know your appointment time and the style price before you sit down — no bigger number once your hair's already parted.",
  },
  {
    icon: "smile",
    title: "Gentle With Kids",
    desc: "Kids' appointments are unrushed and gentle from the first part to the last braid — patient hands for wiggly little ones.",
  },
  {
    icon: "crown",
    title: "Local & Personal",
    desc: "A hometown braiding studio, not a walk-in chain — real conversations, styles you'll actually love, and a braider who knows your name.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "A style consultation before we ever pick up a strand",
  "Your appointment price confirmed before you book",
  "Quality braiding hair used on every install",
  "Flexible scheduling, including evenings and weekends",
  "Kids' and adult appointments, styled with the same care",
];

// Honest trust strip
export const trustBadges = [
  "Skilled & Experienced",
  "Upfront Pricing",
  "Flexible Scheduling",
  "Gentle With Kids",
  "Quality Braiding Hair",
  "Local & Personal",
];

// What We Do (image cards)
export const services = [
  {
    title: "Box Braids",
    desc: "Classic box braids, sized and parted to your preference — neat, even, and built to last with the durability you want.",
    img: "/images/box-braids.jpg",
  },
  {
    title: "Knotless Braids",
    desc: "Feed-in knotless braids that lay flat from the root, with less tension on your scalp and a softer, more natural finish.",
    img: "/images/knotless-braids.jpg",
  },
  {
    title: "Cornrows",
    desc: "Straight-back or intricate cornrow patterns, braided close to the scalp for a clean, long-lasting look.",
    img: "/images/cornrows.jpg",
  },
  {
    title: "Kids' Braiding",
    desc: "Patient, gentle braiding appointments for little ones — fun, comfortable styles that hold up to school and play.",
    img: "/images/kids-braiding.jpg",
  },
  {
    title: "Braid Styling & Updos",
    desc: "Ponytails, buns, half-ups and special-occasion styling for braids you already have — polished for any event.",
    img: "/images/braid-styling.jpg",
  },
  {
    title: "Hair Extensions & Installs",
    desc: "Quality braiding hair and extensions installed with care, matched to your desired length, color and fullness.",
    img: "/images/hair-extensions.jpg",
  },
];

export const reasons = [
  {
    title: "Real Braiding Experience",
    desc: "Box braids, knotless, cornrows and more — handled by someone who braids every day, not a first-timer learning on your hair.",
  },
  {
    title: "Upfront Pricing on Every Style",
    desc: "You'll know the price before your appointment starts. No surprise numbers once your hair's already sectioned.",
  },
  {
    title: "Patient With Every Client",
    desc: "Bring a photo of the style you love — we'll talk through size, length and part pattern before we begin.",
  },
  {
    title: "Hometown, Not a Chain",
    desc: "A local, personal braiding studio in Albany — straight answers and styles you'll love, appointment after appointment.",
  },
];

export const steps = [
  {
    title: "Message Us",
    desc: "Send us a message on Facebook with the style you want, or fill out the form — even a photo of the style helps.",
  },
  {
    title: "We Confirm Your Style & Price",
    desc: "We'll talk through size, length and part pattern, and confirm the price and appointment time together.",
  },
  {
    title: "Book Your Appointment",
    desc: "Pick a day and time that works for you — evenings and weekends available for busy schedules.",
  },
  {
    title: "Sit Back & Get Styled",
    desc: "Your braider takes the time to part, section and braid your style with care, from start to finish.",
  },
  {
    title: "Walk Out Ready",
    desc: "Fresh braids, styled the way you pictured them — ready for school, work, or your next event.",
  },
];

export const testimonials = [
  {
    name: "Tamika W.",
    area: "Albany, GA",
    text: "My knotless braids came out exactly like the picture I sent — neat parts, no pulling, and they still look fresh three weeks later. Booking through Facebook Messenger was so easy too.",
  },
  {
    name: "Destiny R.",
    area: "Leesburg, GA",
    text: "I drove in from Leesburg for my daughter's cornrows before school started and it was worth every mile. So patient with her, and the styles held up perfectly for weeks.",
  },
  {
    name: "Angela P.",
    area: "Sylvester, GA",
    text: "Booked my box braids for a wedding and they were flawless — even parts, great length, and finished right on time. I've already messaged to book my next appointment.",
  },
];

export const areas = [
  "Albany",
  "Leesburg",
  "Sylvester",
  "Dawson",
  "Camilla",
  "Sasser",
  "Newton",
  "Putney",
  "Sale City",
  "Doerun",
  "Baconton",
  "Pretoria",
];

export const faqs = [
  {
    q: "How do I book an appointment?",
    a: "The easiest way is to message us on Facebook with the style you want and a few dates that work for you — we'll confirm your price and appointment time from there. You can also send a request through the form on our Contact page.",
  },
  {
    q: "How long do braids typically last?",
    a: "Most braided styles hold up well for 4–8 weeks with proper care, depending on the style and how you maintain them. We'll walk you through simple care tips at your appointment so your style lasts as long as possible.",
  },
  {
    q: "Do you take walk-ins, or is it appointment-only?",
    a: "We're appointment-only so every client gets our full attention and enough time for their style. Message us on Facebook and we'll usually find you a spot within the week.",
  },
  {
    q: "Do you braid kids' hair?",
    a: "Yes — we love styling kids' hair and take extra time to keep appointments comfortable and gentle for little ones. Just let us know your child's age and the style you'd like when you message us.",
  },
  {
    q: "Do you provide the braiding hair, or should I bring my own?",
    a: "We use quality braiding hair for every install, included in the price of your style. If you'd prefer a specific brand, color or texture, just mention it when you book and we'll do our best to source it.",
  },
  {
    q: "Do you give a price before starting my style?",
    a: "Always. Once we know the style, length and size you want, we'll confirm your price before your appointment — no surprise numbers once you're in the chair.",
  },
  {
    q: "How long does an appointment take?",
    a: "It depends on the style — cornrows can take under two hours, while full box braids or knotless installs typically run 3–6 hours. We'll give you a realistic time estimate when you book.",
  },
  {
    q: "Do you do styling for braids you already have, like updos?",
    a: "Yes — we offer braid styling and updos for braids you already have, perfect for special occasions, ponytails, buns and more. Message us with what you have in mind.",
  },
];

export const gallery = [
  { img: "/images/box-braids.jpg", title: "Box braids" },
  { img: "/images/knotless-braids.jpg", title: "Knotless braids" },
  { img: "/images/cornrows.jpg", title: "Cornrows" },
  { img: "/images/kids-braiding.jpg", title: "Kids' braiding" },
  { img: "/images/braid-styling.jpg", title: "Braid styling & updos" },
  { img: "/images/hair-extensions.jpg", title: "Hair extensions & installs" },
];
