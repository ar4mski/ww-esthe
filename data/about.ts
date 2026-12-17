import { withNbsp } from "./typography";

export type AboutValueId = "precision" | "individual" | "natural";

export const aboutPageContent = withNbsp({
  hero: {
    titleLines: ["Cześć!", "Miło mi, że tu jesteś."],
    lead: "Nazywam się Wiktoria i od ponad 5 lat rozwijam swoją pasję do branży beauty. To, co początkowo było zainteresowaniem estetyką i pielęgnacją, z czasem stało się ważną częścią mojego życia zawodowego.",
    messageLabel: "Napisz do mnie",
  },
  knowledge: {
    eyebrow: "Doświadczenie i wiedza",
    title: "Estetyka poparta wiedzą medyczną.",
    text: "Obecnie jestem studentką III roku pielęgniarstwa. Połączenie doświadczenia zdobywanego w branży beauty z wiedzą medyczną pozwala mi jeszcze lepiej rozumieć potrzeby skóry, znaczenie bezpieczeństwa oraz świadomego podejścia do wykonywanych zabiegów.",
  },
  values: {
    title: "W swojej pracy szczególnie cenię",
    description:
      "Zależy mi, aby każda osoba, która przekracza próg mojego gabinetu, czuła się zaopiekowana, wysłuchana i pewna, że jest w dobrych rękach.",
    items: [
      {
        id: "precision",
        title: "Dokładność",
        text: "Ważne są dla mnie bezpieczeństwo, precyzja oraz świadomy dobór odpowiednich metod.",
      },
      {
        id: "individual",
        title: "Indywidualne podejście",
        text: "Do każdego zabiegu podchodzę indywidualnie, zwracając uwagę nie tylko na oczekiwania, ale również na potrzeby i możliwości skóry.",
      },
      {
        id: "natural",
        title: "Naturalność",
        text: "Estetyka nie powinna zmieniać tego, kim jesteś – ma podkreślać to, co już w Tobie piękne.",
      },
    ] satisfies { id: AboutValueId; title: string; text: string }[],
  },
  belief: {
    title: "Wierzę, że piękno nie wymaga przesady.",
    text: "Najbardziej cenię efekty, które podkreślają naturalne atuty, harmonizują z urodą i pozwalają poczuć się dobrze we własnej skórze.",
  },
  certificates: {
    title: "Kwalifikacje, które stoją za każdym zabiegiem.",
    description:
      "Nieustannie poszerzam swoją wiedzę i rozwijam umiejętności, ponieważ uważam, że w tej branży nauka nigdy się nie kończy. Poniżej znajdziesz ukończone szkolenia wraz z certyfikatami.",
  },
});
