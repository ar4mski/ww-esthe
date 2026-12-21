import { withNbsp } from "./typography";

export type AboutStat = {
  value: string;
  label: string;
};

export const aboutStats = withNbsp({
  experience: { value: "5+ lat", label: "pasji i pracy w branży beauty" },
  nursing: { value: "III rok", label: "studiów na kierunku pielęgniarstwo" },
  trainings: { value: "10+ szkoleń", label: "ukończonych z certyfikatem" },
} satisfies Record<string, AboutStat>);

export const aboutPageContent = withNbsp({
  hero: {
    titleLines: ["Cześć!", "Miło mi, że tu jesteś."],
    lead: "Nazywam się Wiktoria i od ponad 5 lat rozwijam swoją pasję do branży beauty. To, co początkowo było zainteresowaniem estetyką i pielęgnacją, z czasem stało się ważną częścią mojego życia zawodowego.",
    messageLabel: "Napisz do mnie",
  },
  certificates: {
    title: "Kwalifikacje, które stoją za każdym zabiegiem.",
    description:
      "Nieustannie poszerzam swoją wiedzę i rozwijam umiejętności, ponieważ uważam, że w tej branży nauka nigdy się nie kończy. Poniżej znajdziesz ukończone szkolenia wraz z certyfikatami.",
  },
  approach: {
    eyebrow: "Moje podejście",
    title: "Wierzę, że piękno nie wymaga przesady.",
    paragraphs: [
      "Najbardziej cenię efekty, które podkreślają naturalne atuty, harmonizują z urodą i pozwalają poczuć się dobrze we własnej skórze.",
      "Obecnie jestem studentką III roku pielęgniarstwa. Połączenie doświadczenia zdobywanego w branży beauty z wiedzą medyczną pozwala mi jeszcze lepiej rozumieć potrzeby skóry, znaczenie bezpieczeństwa oraz świadomego podejścia do wykonywanych zabiegów.",
    ],
    image: {
      src: "/images/gallery/inne/social-02.jpg",
      alt: "Wiktoria w czarnym żakiecie, w ciepłym świetle",
    },
  },
});
