// One entry per training, in the format the owner provides: category, title,
// organizer, date. Missing organizer or date is simply left out of the meta line.
export type Training = {
  category: string;
  title: string;
  organizer?: string;
  // "YYYY-MM-DD", "YYYY-MM" or "YYYY", as provided; only the year is shown.
  date?: string;
};

// Videos are decorative (the card text says what they show), so they have no alt.
export type TrainingMedia =
  | { type: "video"; src: string; poster: string }
  | { type: "image"; src: string; alt: string };

// A featured training is shown as a card with its own video or photo.
export type FeaturedTraining = Training & {
  media: TrainingMedia;
  // Extra detail for the meta line, e.g. the course length.
  note?: string;
};

// WORKING DATA from the design: to be verified by the owner (see docs/todo.md).
export const featuredTrainings: FeaturedTraining[] = [
  {
    category: "Modelowanie ust",
    title: "Modelowanie ust – Masterclass",
    organizer: "IN SKIN",
    date: "2025-10-01",
    media: {
      type: "video",
      src: "/video/training-inskin.mp4",
      poster: "/images/trainings/training-inskin-poster.jpg",
    },
  },
  {
    category: "Makijaż permanentny brwi",
    title: "Pigmentacja brwi metodą satin brows",
    organizer: "Magdalena Grochulska",
    date: "2022-11",
    note: "4-dniowe szkolenie basic",
    media: {
      type: "image",
      src: "/images/trainings/training-grochulska.jpg",
      alt: "Wiktoria z certyfikatem i trenerką Magdaleną Grochulską",
    },
  },
  {
    category: "Makijaż permanentny brwi",
    title: "Mikropigmentacja brwi – Masterclass Brows",
    organizer: "Oliwia Prabucka",
    media: {
      type: "video",
      src: "/video/training-prabucka.mp4",
      poster: "/images/trainings/training-prabucka-poster.jpg",
    },
  },
];

export const otherTrainings: Training[] = [
  {
    category: "Mezoterapia",
    title: "Mezoterapia igłowa i biostymulatory tkankowe",
    organizer: "IN SKIN",
    date: "2025-10-02",
  },
  { category: "Makijaż permanentny ust", title: "Makijaż permanentny ust" },
  { category: "Laser", title: "Laserowe usuwanie makijażu permanentnego" },
];
