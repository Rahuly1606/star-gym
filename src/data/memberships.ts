export type MembershipPlan = {
  id: "monthly" | "quarterly" | "annual";
  name: string;
  duration: string;
  /** Prices are not supplied by the gym — never invent them. */
  priceLabel: string;
  summary: string;
  /** Honest "at a glance" metadata; inclusions are confirmed at enquiry. */
  facts: { label: string; value: string }[];
  featured: boolean;
  enquiryMessage: string;
};

export const memberships: MembershipPlan[] = [
  {
    id: "monthly",
    name: "Monthly Plan",
    duration: "1 Month",
    priceLabel: "Contact for pricing",
    summary:
      "A flexible starting point — commit a month at a time while you settle into your routine.",
    facts: [
      { label: "Duration", value: "One month" },
      { label: "Pricing", value: "On enquiry" },
      { label: "Inclusions", value: "Confirmed by the team" },
    ],
    featured: false,
    enquiryMessage:
      "Hello STARS GYM, I would like to enquire about the Monthly membership plan.",
  },
  {
    id: "quarterly",
    name: "Quarterly Plan",
    duration: "3 Months",
    priceLabel: "Contact for pricing",
    summary:
      "Three months of consistent training — long enough to build momentum and see habits stick.",
    facts: [
      { label: "Duration", value: "Three months" },
      { label: "Pricing", value: "On enquiry" },
      { label: "Inclusions", value: "Confirmed by the team" },
    ],
    featured: true,
    enquiryMessage:
      "Hello STARS GYM, I would like to enquire about the Quarterly membership plan.",
  },
  {
    id: "annual",
    name: "Annual Plan",
    duration: "12 Months",
    priceLabel: "Contact for pricing",
    summary:
      "The long game — a full year of training with the best value discussed directly with the team.",
    facts: [
      { label: "Duration", value: "Twelve months" },
      { label: "Pricing", value: "On enquiry" },
      { label: "Inclusions", value: "Confirmed by the team" },
    ],
    featured: false,
    enquiryMessage:
      "Hello STARS GYM, I would like to enquire about the Annual membership plan.",
  },
];

export const membershipById = (id: string | null) =>
  memberships.find((m) => m.id === id) ?? null;
