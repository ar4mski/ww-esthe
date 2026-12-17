import { withNbsp } from "./typography";

// Kept out of withNbsp: the slogan's uneven, stepped line breaks are deliberate.
export const homeHeroTitle = "Naturalne piękno w dobrych rękach.";

export const homePageContent = withNbsp({
  hero: {
    eyebrow: "Estetyka, która zaczyna się od Ciebie",
    description:
      "Makijaż permanentny, modelowanie ust i kosmetologia estetyczna w Szczecinie.",
  },
  treatments: {
    title: "Zabiegi",
    description: "Wybrane zabiegi dopasowane do Twoich potrzeb.",
    allLink: "Poznaj całą ofertę",
    moreCard: {
      title: "Wszystkie zabiegi",
      text: "Stymulatory tkankowe, radiofrekwencja mikroigłowa, laserowe usuwanie makijażu permanentnego i inne zabiegi kosmetologii estetycznej.",
    },
  },
  about: {
    title: "Estetyka poparta wiedzą medyczną.",
    text: "Certyfikowane szkolenia z zabiegów makijażu permanentnego, modelowania ust, stymulatorów tkankowych i wielu innych.",
  },
  visit: {
    title: "Twoja wizyta krok po kroku",
    description:
      "Bez pośpiechu i niespodzianek. Zanim zaczniemy, wiesz dokładnie, co Cię czeka.",
  },
  gallery: {
    title: "Moje prace",
    description: "Zobacz efekty zabiegów i poznaj moją estetykę.",
  },
  blog: {
    title: "Wiedza o pięknie",
    description:
      "Piszę o tym, o co najczęściej pytacie mnie w gabinecie: jak się przygotować, czego się spodziewać i jak dbać o efekt.",
    allLink: "Wszystkie artykuły",
    moreCard: {
      title: "Wszystkie artykuły",
      text: "Praktyczne porady o pielęgnacji i zabiegach – wszystko, co warto wiedzieć przed wizytą i po niej.",
      linkLabel: "Czytaj więcej",
    },
  },
});
