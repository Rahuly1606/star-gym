import { site } from "./site";

export type FAQCategory = "Membership & Pricing" | "Training & Programs" | "Location & Contact";

export type FAQItem = {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
  /** Optional in-page action rendered under the answer. */
  links?: { label: string; href: string; external?: boolean }[];
};

export const faqCategories: FAQCategory[] = [
  "Membership & Pricing",
  "Training & Programs",
  "Location & Contact",
];

export const whatsappHref = `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;

export const faqs: FAQItem[] = [
  {
    id: "plans",
    category: "Membership & Pricing",
    question: "What membership plans are available?",
    answer:
      "STARS GYM offers Monthly, Quarterly and Annual membership options. The exact inclusions for each plan are confirmed by the gym team when you enquire — pricing is shared directly at that stage.",
  },
  {
    id: "pricing",
    category: "Membership & Pricing",
    question: "How can I enquire about pricing?",
    answer:
      "Pricing is not published online. Call " +
      site.phone.display +
      ", message the gym on WhatsApp, or send an enquiry through the contact page — the team will share current plans, prices and inclusions.",
    links: [
      { label: "Call the gym", href: `tel:${site.phone.tel}` },
      { label: "WhatsApp", href: whatsappHref, external: true },
    ],
  },
  {
    id: "location",
    category: "Location & Contact",
    question: "Where is STARS GYM located?",
    answer:
      "STARS GYM is at D-Mart backside, KLU Road, beside Bank of Baroda, Kunchanapalle, Tadepalle, Andhra Pradesh 522501 — close to KL University.",
    links: [{ label: "Open in Google Maps", href: site.socials.googleMaps, external: true }],
  },
  {
    id: "hours",
    category: "Location & Contact",
    question: "What are the opening hours?",
    answer:
      "Monday to Saturday: 6:00 AM – 11:00 AM and 4:00 PM – 9:00 PM. Sunday timings are not published online — please call " +
      site.phone.display +
      " to confirm before visiting.",
  },
  {
    id: "contact",
    category: "Location & Contact",
    question: "How can I contact the gym?",
    answer:
      "Call " +
      site.phone.display +
      ", message on WhatsApp, or send an enquiry via the contact page. STARS GYM is also on Instagram and Facebook.",
    links: [
      { label: "Call", href: `tel:${site.phone.tel}` },
      { label: "Instagram", href: site.socials.instagram, external: true },
      { label: "Facebook", href: site.socials.facebook, external: true },
    ],
  },
  {
    id: "directions",
    category: "Location & Contact",
    question: "How can I get directions?",
    answer:
      "Open the gym in Google Maps for turn-by-turn directions. If you are coming from KL University, STARS GYM sits just off KLU Road, behind D-Mart and beside Bank of Baroda.",
    links: [{ label: "Get directions", href: site.socials.googleDirections, external: true }],
  },
  {
    id: "separate-services",
    category: "Training & Programs",
    question: "Are the listed programs separate services?",
    answer:
      "The programs shown — strength, cardio, functional, weights, mobility and endurance — describe training focuses the gym can be queried about. Ask the team which of these are currently run as structured sessions.",
  },
  {
    id: "choose-program",
    category: "Training & Programs",
    question: "How do I choose the right training focus?",
    answer:
      "Start with what you want most: strength, stamina, mobility or overall fitness. Then speak to the STARS GYM team about your goals — they can guide you towards a suitable starting point.",
    links: [
      { label: "Enquire about training", href: `/contact?type=training` },
    ],
  },
];
