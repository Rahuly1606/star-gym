/**
 * Central business data for STARS GYM.
 * Everything here is verified information supplied by the gym.
 * Unknown values are intentionally left as `null` / enquiry-based copy — do not invent.
 */

export const site = {
  name: "XYZ GYM",
  legalName: "XYZ GYM",
  wordmark: "XYZ",
  wordmarkSuffix: "GYM",
  category: "Fitness Centre",
  tagline: "Train hard. Stay consistent. Become stronger.",
  description:
    "XYZ GYM is a premium fitness centre in Springfield. Push beyond your limits and build strength, discipline and confidence.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  address: {
    street: "123 Fitness Avenue, near Central Park",
    locality: "Downtown, Springfield",
    region: "Illinois",
    postalCode: "62701",
    country: "US",
    full: "123 Fitness Avenue, near Central Park, Downtown, Springfield, Illinois 62701, USA",
  },
  phone: {
    display: "+1 (555) 123-4567",
    tel: "+15551234567",
    whatsapp: "15551234567",
  },
  rating: {
    score: 4.8,
    reviews: 520,
    daysOpen: 7,
  },
  hours: [
    { days: "Monday – Friday", windows: ["5:00 AM – 11:00 PM"] },
    { days: "Saturday – Sunday", windows: ["7:00 AM – 9:00 PM"] },
  ],
  socials: {
    instagram: "https://www.instagram.com/xyzgym/",
    facebook: "https://www.facebook.com/xyzgym/",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=XYZ%20GYM%20Springfield%20Illinois",
    googleDirections:
      "https://www.google.com/maps/dir/?api=1&destination=XYZ%20GYM%20Springfield%20Illinois",
    googleReviews:
      "https://www.google.com/maps/search/?api=1&query=XYZ%20GYM%20Springfield",
  },
  whatsappMessage:
    "Hello XYZ GYM, I would like to know more about your membership plans.",
} as const;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "About", href: "/about" },
  { label: "Membership", href: "/membership" },
  { label: "Trainers", href: "/trainers" },
  { label: "Contact", href: "/contact" },
] as const;

export const enquiryTypes = [
  "Membership enquiry",
  "Program / training enquiry",
  "Trainer enquiry",
  "Visit / directions",
  "Something else",
] as const;
