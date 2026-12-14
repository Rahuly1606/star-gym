import { images, type Img } from "./images";

export type Program = {
  slug: string;
  index: string;
  name: string;
  /** Two-word label used in compact navigation lists. */
  shortLabel: string;
  /** One-line promise shown under the title. */
  tagline: string;
  /** Short description for cards and the showcase. */
  description: string;
  /** Longer editorial copy for the detail page. */
  longDescription: string[];
  /** General training objectives — not verified gym-specific services. */
  objectives: string[];
  /** General benefits of this style of training. */
  benefits: string[];
  image: Img;
  detailImage: Img;
};

/**
 * Proposed training categories.
 * These are presented as general training focuses — confirm availability,
 * scheduling and coaching with the STARS GYM team.
 */
export const programs: Program[] = [
  {
    slug: "strength-training",
    index: "01",
    name: "Strength Training",
    shortLabel: "Strength",
    tagline: "Build strength that carries.",
    description:
      "Progressive barbell and compound-lift work to develop real, usable strength — built on technique, patience and consistency.",
    longDescription: [
      "Strength training is the foundation of everything that follows. It teaches your body to produce force under control: the hinge, the squat, the press, the pull. Done well, it changes how you move, how you carry yourself and how far you can push.",
      "At STARS GYM, the focus is on showing up, lifting with intent and letting the numbers climb over time. Every session is an investment in a stronger version of you.",
    ],
    objectives: [
      "Learn and refine the core barbell movements",
      "Build force production through progressive overload",
      "Develop bracing, bracing and joint stability",
      "Track lifts and grow strength deliberately",
    ],
    benefits: [
      "Greater full-body strength",
      "Improved bone and joint resilience",
      "Stronger posture and movement quality",
      "Measurable progress you can see in your log",
    ],
    image: images.programStrength,
    detailImage: images.deadliftClose,
  },
  {
    slug: "cardio-conditioning",
    index: "02",
    name: "Cardio Conditioning",
    shortLabel: "Cardio",
    tagline: "Engine work for a bigger engine.",
    description:
      "Structured conditioning sessions that build stamina, heart health and the work capacity to keep going when it gets hard.",
    longDescription: [
      "Conditioning is what lets you train harder, recover faster and stay in the game longer. Cardio conditioning combines steady work with intensity to improve your cardiovascular system and your ability to sustain effort.",
      "The goal is simple: raise your capacity. The result is a body that can keep up with the life you want to live.",
    ],
    objectives: [
      "Improve cardiovascular efficiency",
      "Build work capacity across time domains",
      "Learn pacing that applies inside and outside the gym",
      "Balance intensity with sustainable recovery",
    ],
    benefits: [
      "Better stamina in daily life",
      "Healthier heart and lungs",
      "Improved recovery between sessions",
      "A calmer, more controlled response to intensity",
    ],
    image: images.programCardio,
    detailImage: images.programConditioning,
  },
  {
    slug: "functional-fitness",
    index: "03",
    name: "Functional Fitness",
    shortLabel: "Functional",
    tagline: "Train for the way you move.",
    description:
      "Movement-led training that mirrors real life — carrying, lifting, pushing, bracing — so your gym work shows up everywhere else.",
    longDescription: [
      "Functional fitness trains the patterns your body actually uses: lifting a bag, carrying groceries, pushing a door, getting off the floor. Every movement has a purpose beyond the gym floor.",
      "Sessions blend strength, mobility and conditioning into patterns that teach your body to work as one system.",
    ],
    objectives: [
      "Train movement patterns, not isolated muscles",
      "Improve coordination and body awareness",
      "Build strength you can use outside the gym",
      "Develop balance, stability and control",
    ],
    benefits: [
      "Better movement in everyday life",
      "Reduced risk of everyday strain",
      "Improved athleticism and coordination",
      "A training style that never feels routine",
    ],
    image: images.programFunctional,
    detailImage: images.stretchGroup,
  },
  {
    slug: "weight-training",
    index: "04",
    name: "Weight Training",
    shortLabel: "Weights",
    tagline: "Sculpt with intent.",
    description:
      "Machine, dumbbell and barbell work focused on muscle development, clean form and steady progress over the long term.",
    longDescription: [
      "Weight training is about deliberate, controlled work. Each set is a conversation with your body — how much, how cleanly, how consistently. The goal is muscle development built on correct form, not ego lifts.",
      "Whether you are starting out or refining years of training, weight training gives you a clear, measurable path to a stronger physique.",
    ],
    objectives: [
      "Develop muscle through structured volume",
      "Master safe, repeatable lifting technique",
      "Build balanced strength across the body",
      "Progress methodically without stalling",
    ],
    benefits: [
      "Visible muscle development over time",
      "Improved body composition",
      "Better mind-muscle connection",
      "Confidence under load",
    ],
    image: images.programWeights,
    detailImage: images.curlsBokeh,
  },
  {
    slug: "flexibility-mobility",
    index: "05",
    name: "Flexibility & Mobility",
    shortLabel: "Mobility",
    tagline: "Move freely. Recover fully.",
    description:
      "Dedicated range-of-motion work for hips, shoulders, spine and ankles — the training most people skip and every body needs.",
    longDescription: [
      "Strength without range is incomplete. Flexibility and mobility work is the quiet discipline that keeps joints healthy, movement smooth and training sustainable for years.",
      "Expect controlled stretches, joint-specific drills and breathing-led work that unlocks everything you do in the gym.",
    ],
    objectives: [
      "Restore and build usable range of motion",
      "Open hips, shoulders and spine",
      "Improve recovery between sessions",
      "Reduce stiffness from desk-bound days",
    ],
    benefits: [
      "Freer, easier movement",
      "Less stiffness and tension",
      "Better lifting positions",
      "A body that recovers faster",
    ],
    image: images.programFlexibility,
    detailImage: images.stretchGroup,
  },
  {
    slug: "endurance-training",
    index: "06",
    name: "Endurance Training",
    shortLabel: "Endurance",
    tagline: "Go longer. Stay sharper.",
    description:
      "Sustained-effort training that builds the stamina to last — longer sessions, harder finishes and the mental grit to keep going.",
    longDescription: [
      "Endurance is earned through time under effort. This training focus builds the ability to stay working when others stop: longer sets, longer sessions and the discipline to hold form when fatigue arrives.",
      "It is as much mental as physical. The engine improves; so does the person driving it.",
    ],
    objectives: [
      "Extend time-to-fatigue across movements",
      "Build mental resilience under steady effort",
      "Improve aerobic base and recovery",
      "Raise overall training volume safely",
    ],
    benefits: [
      "Improved stamina and staying power",
      "Stronger mental discipline",
      "Better aerobic fitness",
      "More capacity for every other style of training",
    ],
    image: images.programEndurance,
    detailImage: images.pushupDark,
  },
];

export const programBySlug = (slug: string) => programs.find((p) => p.slug === slug);

export const programEnquiryMessage = (name: string) =>
  `Hello STARS GYM, I would like to know more about your ${name} sessions.`;
