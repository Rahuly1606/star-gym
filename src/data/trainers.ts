import { images, type Img } from "./images";

/**
 * Instructor profile slots.
 *
 * IMPORTANT: No real trainer names, qualifications or biographies have been
 * supplied by STARS GYM. These entries are honest, clearly-labelled editable
 * slots — never present fictional people as genuine employees.
 *
 * When real data is supplied, fill `name`, `role`, `bio`, `expertise`,
 * `experience` and replace `image` with a real portrait.
 */
export type Trainer = {
  id: string;
  slot: string;
  name: string | null;
  role: string;
  experience: string | null;
  expertise: string[];
  bio: string;
  image: Img;
  isPlaceholder: boolean;
};

export const trainers: Trainer[] = [
  {
    id: "coach-01",
    slot: "01",
    name: null,
    role: "Instructor profile — to be confirmed",
    experience: null,
    expertise: ["Specialisation to be confirmed"],
    bio: "This slot is reserved for a member of the STARS GYM coaching team. Name, experience, specialisation and certifications will be published here once confirmed by the gym.",
    image: images.trainerSlot1,
    isPlaceholder: true,
  },
  {
    id: "coach-02",
    slot: "02",
    name: null,
    role: "Instructor profile — to be confirmed",
    experience: null,
    expertise: ["Specialisation to be confirmed"],
    bio: "Profile pending. Trainer details are added only after verification with the gym — no fabricated names or qualifications are ever displayed on this site.",
    image: images.trainerSlot2,
    isPlaceholder: true,
  },
  {
    id: "coach-03",
    slot: "03",
    name: null,
    role: "Instructor profile — to be confirmed",
    experience: null,
    expertise: ["Specialisation to be confirmed"],
    bio: "A place held for the people who coach on the STARS GYM floor. Their story, approach and credentials will appear here when supplied.",
    image: images.trainerSlot3,
    isPlaceholder: true,
  },
  {
    id: "coach-04",
    slot: "04",
    name: null,
    role: "Instructor profile — to be confirmed",
    experience: null,
    expertise: ["Specialisation to be confirmed"],
    bio: "Instructor profiles are edited in one central data file, so verified details can go live across the site in minutes.",
    image: images.trainerSlot4,
    isPlaceholder: true,
  },
];

export const trainerSlotLabel = (trainer: Trainer) => `Instructor ${trainer.slot}`;
