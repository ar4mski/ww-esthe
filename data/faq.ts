import { withNbsp } from "./typography";

export const contactFaqs = withNbsp([
  {
    question: "Jak przygotować się do wizyty?",
    answer:
      "Przyjdź wypoczęta, bez makijażu w okolicy zabiegowej. Na 24–48 godzin przed wizytą unikaj alkoholu, a przed zabiegami z użyciem igły – jeśli to dla Ciebie bezpieczne – także leków przeciwbólowych z grupy NLPZ, np. aspiryny czy ibuprofenu. Szczegółowe zalecenia znajdziesz na stronie wybranego zabiegu.",
  },
  {
    question: "Ile trwa konsultacja?",
    answer:
      "Konsultacja trwa zwykle 15–30 minut i jest częścią każdej wizyty. Rozmawiamy o Twoich oczekiwaniach, sprawdzamy przeciwwskazania i wspólnie ustalamy plan. Zabieg wykonuję dopiero wtedy, gdy masz pewność, że to dobry wybór.",
  },
  {
    question: "Jak wybrać właściwy zabieg?",
    answer:
      "Nie musisz wiedzieć tego przed wizytą. Napisz mi, co chciałabyś podkreślić lub poprawić – podczas konsultacji ocenię Twoje rysy, kondycję skóry i oczekiwania, a potem zaproponuję zabieg, który da naturalny efekt. Jeśli coś nie będzie dla Ciebie dobrym rozwiązaniem, powiem o tym otwarcie.",
  },
  {
    question: "Czy przy gabinecie jest darmowy parking?",
    answer:
      "Tak, w pobliżu gabinetu dostępne są bezpłatne miejsca parkingowe na ulicy. Dokładne wskazówki dojazdu prześlę po umówieniu wizyty.",
  },
  {
    question: "Czy przed wizytą muszę się umówić?",
    answer:
      "Tak, wszystkie zabiegi umawiane są na konkretny termin. Wolny termin zarezerwujesz online przez Booksy. Jeśli masz pytania, napisz na Instagramie, WhatsAppie lub Messengerze.",
  },
  {
    question: "Jakie formy płatności są dostępne?",
    answer:
      "Akceptuję płatność gotówką oraz kartą płatniczą bezpośrednio w gabinecie.",
  },
  {
    question: "Co jeśli muszę odwołać lub przełożyć wizytę?",
    answer:
      "Napisz jak najszybciej przez wybrany komunikator, a wspólnie ustalimy nowy termin. Szczegóły dotyczące odwołania wizyty znajdziesz w regulaminie.",
  },
] as const);
