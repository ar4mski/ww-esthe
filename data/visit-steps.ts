export interface VisitStepData {
  number: string;
  text: string;
  title: string;
}

export const visitSteps: VisitStepData[] = [
  {
    number: "1",
    title: "Konsultacja",
    text: "Rozmawiamy o Twoich oczekiwaniach. Konsultacja trwa 15–30 minut i jest częścią każdej wizyty.",
  },
  {
    number: "2",
    title: "Indywidualny plan",
    text: "Dobieramy zabieg i technikę do Twojej urody oraz kondycji skóry, aby efekt był naturalny.",
  },
  {
    number: "3",
    title: "Spokojny zabieg",
    text: "Dbam o Twój komfort i wyjaśniam każdy etap. Możesz na bieżąco zadawać pytania.",
  },
  {
    number: "4",
    title: "Pielęgnacja po wizycie",
    text: "Otrzymujesz jasne zalecenia i krem do pielęgnacji w domu, aby wspierać gojenie.",
  },
];
