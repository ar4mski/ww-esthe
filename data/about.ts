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
  nursing: {
    eyebrow: "Pielęgniarstwo",
    title: "Estetyka poparta wiedzą medyczną.",
    text: "Doświadczenie z branży beauty łączę z wiedzą ze studiów pielęgniarskich. Dzięki temu lepiej rozumiem skórę i wiem, co sprawia, że zabieg jest bezpieczny.",
    items: [
      {
        title: "Anatomia",
        text: "Znam budowę twarzy oraz przebieg naczyń i nerwów, więc wiem, gdzie i na jaką głębokość podać preparat.",
      },
      {
        title: "Farmakologia",
        text: "Przed każdym zabiegiem pytam o zdrowie i leki. Wiem, które z nich wpływają na krzepliwość i gojenie.",
      },
      {
        title: "Aseptyka",
        text: "Pracuję na sterylnych, jednorazowych igłach i w rękawiczkach, zgodnie z zasadami higieny medycznej.",
      },
      {
        title: "Bezpieczeństwo",
        text: "Wiem, kiedy zabieg trzeba przełożyć albo skierować Cię do lekarza, i jak zareagować na niepokojące objawy.",
      },
    ],
  },
  certificates: {
    title: "Kwalifikacje, które stoją za każdym zabiegiem.",
    description:
      "Nieustannie poszerzam swoją wiedzę i rozwijam umiejętności, ponieważ uważam, że w tej branży nauka nigdy się nie kończy. Poniżej znajdziesz ukończone szkolenia wraz z certyfikatami.",
  },
});
