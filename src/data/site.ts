/**
 * Central business data for STARS GYM.
 * Everything here is verified information supplied by the gym.
 * Unknown values are intentionally left as `null` / enquiry-based copy — do not invent.
 */

export const site = {
  name: "STARS GYM",
  legalName: "STARS GYM",
  wordmark: "STARS",
  wordmarkSuffix: "GYM",
  category: "Fitness Centre",
  tagline: "Train hard. Stay consistent. Become stronger.",
  description:
    "STARS GYM is a fitness centre in Tadepalle, Andhra Pradesh. Push beyond your limits and build strength, discipline and confidence.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  address: {
    street: "D-Mart backside, KLU Road, beside Bank of Baroda",
    locality: "Kunchanapalle, Tadepalle",
    region: "Andhra Pradesh",
    postalCode: "522501",
    country: "IN",
    full: "D-Mart backside, KLU Road, beside Bank of Baroda, Kunchanapalle, Tadepalle, Andhra Pradesh 522501, India",
  },
  phone: {
    display: "+91 98853 82525",
    tel: "+919885382525",
    whatsapp: "919885382525",
  },
  rating: {
    score: 4.9,
    reviews: 713,
    daysOpen: 6,
  },
  hours: [
    { days: "Monday – Saturday", windows: ["6:00 AM – 11:00 AM", "4:00 PM – 9:00 PM"] },
    { days: "Sunday", windows: ["Timings not published — please call"] },
  ],
  socials: {
    instagram: "https://www.instagram.com/stars_gym9/",
    facebook: "https://www.facebook.com/p/STARS-GYM-tadepalli-100054458919937/",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=STARS%20GYM%20KLU%20Road%20Tadepalle%20Andhra%20Pradesh%20522501",
    googleDirections:
      "https://www.google.com/maps/dir/?api=1&destination=STARS%20GYM%20KLU%20Road%20Tadepalle%20Andhra%20Pradesh%20522501",
    googleReviews:
      "https://www.google.com/maps/search/?api=1&query=STARS%20GYM%20Tadepalle",
  },
  whatsappMessage:
    "Hello STARS GYM, I would like to know more about your membership plans.",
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
