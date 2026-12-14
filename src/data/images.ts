/**
 * Central image registry.
 * Every photograph used across the site is referenced from here, so the entire
 * visual library can be replaced with real STARS GYM photography in one place.
 *
 * Current images: carefully selected royalty-free photographs (Unsplash).
 * To use real gym photos, replace `src` with a path such as `/images/hero.jpg`
 * (place the file in `public/images/`).
 */

export type Img = {
  src: string;
  alt: string;
  /** Optional focal point for object-position, useful when cropping. */
  position?: string;
};

const unsplash = (id: string, width = 1800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

export const images = {
  // —— Hero & lead visuals ——
  heroFeature: {
    src: unsplash("1550345332-09e3ac987658", 1200),
    alt: "Athlete gripping a dumbbell in a dark, dramatically lit gym",
    position: "50% 30%",
  },
  heroGlow: {
    src: unsplash("1541534741688-6078c6bfb5c5", 1600),
    alt: "Woman pressing a barbell overhead in a dim training hall",
    position: "50% 40%",
  },

  // —— Programs ——
  programStrength: {
    src: unsplash("1574680096145-d05b474e2155", 1600),
    alt: "Lifter positioning a loaded barbell across the shoulders",
    position: "50% 35%",
  },
  programCardio: {
    src: unsplash("1552674605-db6ffd4facb5", 1600),
    alt: "Runners training together against a clear evening sky",
    position: "50% 45%",
  },
  programFunctional: {
    src: unsplash("1554284126-aa88f22d8b74", 1600),
    alt: "Group training session with barbells in a gym",
    position: "50% 40%",
  },
  programWeights: {
    src: unsplash("1583454110551-21f2fa2afe61", 1600),
    alt: "Close-up of an athlete curling dumbbells under gym lighting",
    position: "50% 40%",
  },
  programFlexibility: {
    src: unsplash("1544367567-0f2fcb009e0b", 1600),
    alt: "Silhouetted athlete stretching in a deep lunge at dusk",
    position: "50% 40%",
  },
  programEndurance: {
    src: unsplash("1526506118085-60ce8714f8c5", 1600),
    alt: "Athlete performing strict pull-ups from a high bar",
    position: "50% 30%",
  },
  programConditioning: {
    src: unsplash("1599058917212-d750089bc07e", 1600),
    alt: "Battle rope training in an open industrial space",
    position: "50% 50%",
  },

  // —— Interiors & atmosphere ——
  interiorRacks: {
    src: unsplash("1558611848-73f7eb4001a1", 1600),
    alt: "Power racks and loaded barbells in a dark gym interior",
    position: "50% 40%",
  },
  interiorHall: {
    src: unsplash("1571902943202-507ec2618e8f", 1600),
    alt: "Industrial gym floor lined with training stations",
    position: "50% 45%",
  },
  interiorWide: {
    src: unsplash("1540497077202-7c8a3999166f", 1600),
    alt: "Wide view of an equipped gym training floor",
    position: "50% 45%",
  },
  dumbbellRack: {
    src: unsplash("1534438327276-14e5300c3a48", 1600),
    alt: "Rows of dumbbells along a gym wall",
    position: "50% 40%",
  },

  // —— Training action ——
  deadliftClose: {
    src: unsplash("1517836357463-d25dfeac3438", 1600),
    alt: "Athlete bracing at the start of a barbell deadlift",
    position: "50% 40%",
  },
  deadliftWarm: {
    src: unsplash("1584735935682-2f2b69dff9d2", 1600),
    alt: "Hands gripping a loaded barbell close to the floor",
    position: "50% 50%",
  },
  pressDark: {
    src: unsplash("1541534741688-6078c6bfb5c5", 1600),
    alt: "Athlete driving a barbell overhead with focus",
    position: "50% 40%",
  },
  benchPress: {
    src: unsplash("1532029837206-abbe2b7620e3", 1600),
    alt: "Athlete pressing a barbell on a bench under gym lights",
    position: "50% 45%",
  },
  pushupDark: {
    src: unsplash("1599901860904-17e6ed7083a0", 1600),
    alt: "Athlete holding a controlled push-up on the gym floor",
    position: "50% 50%",
  },
  bentRow: {
    src: unsplash("1517963879433-6ad2b056d712", 1600),
    alt: "Barbell row being pulled from the floor",
    position: "50% 45%",
  },
  hipThrust: {
    src: unsplash("1546483875-ad9014c88eba", 1600),
    alt: "Athlete working through a hip extension movement on a bench",
    position: "50% 45%",
  },
  curlsBokeh: {
    src: unsplash("1581009146145-b5ef050c2e1e", 1600),
    alt: "Athlete mid-set with dumbbells in low light",
    position: "50% 35%",
  },
  ropeHands: {
    src: unsplash("1517344884509-a0c97ec11bcc", 1600),
    alt: "Hands driving battle ropes in black and white",
    position: "50% 50%",
  },
  platesFloor: {
    src: unsplash("1521805103424-d8f8430e8933", 1600),
    alt: "Loaded barbell resting on a gym floor",
    position: "50% 55%",
  },

  // —— Instructor slots (atmospheric placeholders, not real staff photos) ——
  trainerSlot1: {
    src: unsplash("1581009146145-b5ef050c2e1e", 1200),
    alt: "Athlete training in low light — profile placeholder",
    position: "50% 28%",
  },
  trainerSlot2: {
    src: unsplash("1548690312-e3b507d8c110", 1200),
    alt: "Athlete with battle ropes in moody light — profile placeholder",
    position: "50% 30%",
  },
  trainerSlot3: {
    src: unsplash("1434682881908-b43d0467b798", 1200),
    alt: "Athlete seen from behind under gym lighting — profile placeholder",
    position: "50% 30%",
  },
  trainerSlot4: {
    src: unsplash("1584735935682-2f2b69dff9d2", 1200),
    alt: "Hands gripping a loaded barbell — profile placeholder",
    position: "50% 40%",
  },

  // —— Misc ——
  stretchGroup: {
    src: unsplash("1518611012118-696072aa579a", 1600),
    alt: "Group mobility session on training mats",
    position: "50% 45%",
  },
  equipmentDetail: {
    src: unsplash("1579758629938-03607ccdbaba", 1600),
    alt: "Dumbbells and resistance band arranged on a wooden floor",
    position: "50% 50%",
  },
} satisfies Record<string, Img>;
