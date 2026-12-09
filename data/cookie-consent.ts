export const cookieConsentContent = {
  title: "Twoja prywatność",
  shortDescription:
    "Pliki cookie są niezbędne do działania strony. Za Twoją zgodą używamy ich też do statystyk (Google Analytics) i wczytujemy zdjęcia autorów opinii z Google.",
  description:
    "Używamy plików cookie, aby strona działała poprawnie oraz — za Twoją zgodą — do analizy ruchu na stronie (np. Google Analytics) oraz wczytywania treści z serwerów Google (zdjęcia autorów opinii). Możesz zaakceptować wszystkie pliki cookie, odrzucić opcjonalne albo dostosować swój wybór.",
  privacyPolicyLabel: "Polityka prywatności",
  acceptAllLabel: "Akceptuj wszystkie",
  rejectShortLabel: "Tylko niezbędne",
  settingsLabel: "Ustawienia",
  saveSettingsLabel: "Zapisz wybór",
  reopenLabel: "Ustawienia cookies",
  categories: [
    {
      id: "necessary",
      label: "Niezbędne",
      description:
        "Konieczne do prawidłowego działania strony. Nie można ich wyłączyć.",
      required: true,
    },
    {
      id: "analytics",
      label: "Analityczne",
      description:
        "Pomagają nam zrozumieć, jak odwiedzający korzystają ze strony (np. Google Analytics).",
      required: false,
    },
    {
      id: "googleContent",
      label: "Treści z Google",
      description:
        "Zdjęcia profilowe autorów opinii z Map Google wczytywane z serwerów Google. Google otrzymuje wtedy Twój adres IP.",
      required: false,
    },
  ],
} as const;
