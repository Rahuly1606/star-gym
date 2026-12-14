import { images, type Img } from "./images";

export type GalleryItem = Img & {
  id: string;
  caption: string;
  /** Masonry span — controls the editorial rhythm of the grid. */
  span: "wide" | "portrait" | "square" | "tall";
};

/**
 * Nine images, arranged in three balanced masonry columns
 * (each column ≈ equal total height at desktop).
 */
export const gallery: GalleryItem[] = [
  {
    id: "g01",
    caption: "The training floor, early hours",
    span: "wide",
    ...images.interiorHall,
  },
  {
    id: "g02",
    caption: "Loaded and ready",
    span: "portrait",
    ...images.deadliftClose,
  },
  {
    id: "g03",
    caption: "Lockout overhead",
    span: "square",
    ...images.pressDark,
  },
  {
    id: "g04",
    caption: "The rack wall",
    span: "portrait",
    ...images.interiorRacks,
  },
  {
    id: "g05",
    caption: "Repeatable effort",
    span: "square",
    ...images.benchPress,
  },
  {
    id: "g06",
    caption: "Rope work",
    span: "wide",
    ...images.ropeHands,
  },
  {
    id: "g07",
    caption: "Rows on rows",
    span: "square",
    ...images.dumbbellRack,
  },
  {
    id: "g08",
    caption: "Ground level",
    span: "wide",
    ...images.pushupDark,
  },
  {
    id: "g09",
    caption: "Strict pull-ups",
    span: "portrait",
    ...images.programEndurance,
  },
];

/** Gallery images are illustrative until real STARS GYM photography is supplied. */
export const galleryNote =
  "Photography shown is illustrative. Actual STARS GYM photographs will replace it here.";
