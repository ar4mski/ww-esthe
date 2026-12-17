import { withNbsp } from "./typography";

// One entry per training, in the format the owner provides: category, title,
// organizer, date. Missing organizer or date is simply left out of the meta line.
export type Training = {
  category: string;
  title: string;
  organizer?: string;
  // "YYYY-MM-DD", "YYYY-MM" or "YYYY", as provided; only the year is shown.
  date?: string;
  // Extra detail for the meta line, e.g. the course length.
  note?: string;
};

// Videos are decorative (the card text says what they show), so they have no alt.
export type TrainingMedia =
  | { type: "video"; src: string; poster: string }
  | { type: "image"; src: string; alt: string };

// A featured training is shown as a card with its own video or photo.
export type FeaturedTraining = Training & {
  media: TrainingMedia;
};

export const featuredTrainings: FeaturedTraining[] = withNbsp([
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
    date: "2025",
    media: {
      type: "video",
      src: "/video/training-prabucka.mp4",
      poster: "/images/trainings/training-prabucka-poster.jpg",
    },
  },
]);

const otherTrainings: Training[] = withNbsp([
  {
    category: "Wolumetria",
    title: "Wolumetria twarzy",
    organizer: "Aesthetic Clinic AnCosmo, Anna Ilchenko",
    date: "2026-12",
  },
  {
    category: "Toksyna botulinowa",
    title: "BTX Effect",
    organizer: "VIP Academy, Patrycja Białek",
    date: "2026-06-11",
  },
  {
    category: "Mezoterapia",
    title: "Mezoterapia igłowa i biostymulatory tkankowe",
    organizer: "IN SKIN",
    date: "2025-10-02",
  },
  {
    category: "Modelowanie ust",
    title: "Modelowanie ust metodą Russian Lips",
    organizer: "Este Skin, Patrycja S.",
    date: "2025-07-20",
  },
  {
    category: "Makijaż permanentny ust",
    title: "Lips Perfection – Masterclass",
    organizer: "Oliwia Magdalena Białczyk",
    date: "2025",
  },
  {
    category: "Laminacja rzęs",
    title: "Lash Lami Basic",
    organizer: "Doctor Lami",
    date: "2023-06-12",
  },
  {
    category: "Makijaż permanentny ust",
    title: "Pigmentacja ust – Basic Lips",
    organizer: "PMU Academy, Monika Kapusta",
    date: "2023-03-02",
  },
]);

// The full list repeats the featured trainings, newest first. Dates compare as
// strings, so a bare year sorts after the dated trainings of that year.
export const allTrainings: Training[] = [
  ...featuredTrainings,
  ...otherTrainings,
].sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
