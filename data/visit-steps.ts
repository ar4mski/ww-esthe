import { withNbsp } from "./typography";

export interface VisitStepData {
  text: string;
  title: string;
}

export const visitSteps: VisitStepData[] = withNbsp([
  {
    title: "Konsultacja",
    text: "Rozmawiamy o Twoich oczekiwaniach. Konsultacja trwa 15–30 minut i jest częścią każdej wizyty.",
  },
  {
    title: "Indywidualny plan",
    text: "Dobieramy zabieg i technikę do Twojej urody oraz kondycji skóry, aby efekt był naturalny.",
  },
  {
    title: "Spokojny zabieg",
    text: "Dbam o Twój komfort i wyjaśniam każdy etap. Możesz na bieżąco zadawać pytania.",
  },
  {
    title: "Pielęgnacja po wizycie",
    text: "Otrzymujesz jasne zalecenia i krem do pielęgnacji w domu, aby wspierać gojenie.",
  },
]);
