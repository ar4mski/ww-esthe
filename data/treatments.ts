import { withNbsp } from "./typography";

type ParagraphSection = {
  heading: string;
  paragraphs: string[];
};

type ListSection = {
  heading: string;
  items: string[];
  ordered?: boolean;
};

type ItemGroup = {
  heading: string;
  items: string[];
};

/** A long list split into labelled topic groups. */
type GroupedListSection = {
  heading: string;
  /** Ordered so that the two tablet columns come out similar in height. */
  groups: ItemGroup[];
};

/** The same stages, in this order, on every treatment page. */
export const aftercareStages = [
  { key: "firstTwoDays", label: "Pierwsze 48 godzin" },
  { key: "untilHealed", label: "Do zagojenia" },
  { key: "afterHealing", label: "Po zagojeniu" },
] as const;

export type AftercareStage = (typeof aftercareStages)[number]["key"];

/** Each item sits in the stage it ends in; a longer duration is said in the item itself. */
type AftercareSection = {
  heading: string;
  stages: Partial<Record<AftercareStage, string[]>>;
  /** Opens the line under the steps, followed by the message link. */
  contactQuestion: string;
};

type RecoverySection = ParagraphSection & {
  symptomsHeading: string;
  symptoms: string[];
};

export type Treatment = {
  slug: string;
  title: string;
  shortDescription: string;
  duration: string;
  price: string;
  recoveryTime: string;
  /** A number, a range ("3–6") or "kilka"; explain it in `description`. Omit to hide it. */
  sessionCount?: string;
  /** Short form, e.g. "4–5 tyg."; shown in the "Po zabiegu" numbers row. */
  finalEffectTime?: string;
  imageAlt: string;
  /** CSS object-position of the hero photo, when the centred crop cuts off the face. */
  heroImagePosition?: string;
  /** Page title for search results; defaults to "{title} w Szczecinie". */
  seoTitle?: string;
  procedureVideo?: {
    src: string;
    eyebrow?: string;
    title?: string;
    description?: string;
  };
  forWho?: ParagraphSection;
  description: ParagraphSection;
  preparation: ListSection;
  contraindications: GroupedListSection;
  recovery: RecoverySection;
  /** Shown as numbered steps, like the home page's visit. */
  aftercare: AftercareSection;
  faqs: { question: string; answer: string }[];
};

export const treatmentImages: Record<string, string> = {
  "modelowanie-ust": "/images/treatments/modelowanie-ust/cover.jpg",
  "stymulatory-tkankowe": "/images/treatments/stymulatory-tkankowe/cover.jpg",
  "makijaz-permanentny-brwi":
    "/images/treatments/makijaz-permanentny-brwi/cover.jpg",
  "makijaz-permanentny-ust":
    "/images/treatments/makijaz-permanentny-ust/cover.jpg",
  "mezoterapia-mikroiglowa":
    "/images/treatments/mezoterapia-mikroiglowa/cover.jpg",
  "rf-radiofrekwencja": "/images/treatments/rf-radiofrekwencja/cover.jpg",
  "wolumetria-twarzy": "/images/treatments/wolumetria-twarzy/cover.jpg",
};

export const treatments: Treatment[] = withNbsp(
  [
    {
      slug: "wolumetria-twarzy",
      title: "Wolumetria twarzy",
      shortDescription:
        "Przywrócenie objętości i podparcia tam, gdzie ich brakuje: policzki, broda, linia żuchwy, skronie. Subtelna poprawa proporcji, po której twarz wygląda na wypoczętą.",
      duration: "30–50 minut",
      price: "od 650 zł",
      recoveryTime: "do 7 dni",
      finalEffectTime: "2–4 tyg.",
      imageAlt:
        "Twarz kobiety z wyraźnie zarysowanymi kośćmi policzkowymi i linią żuchwy.",
      forWho: {
        heading: "Dla kogo jest zabieg?",
        paragraphs: [
          "Wolumetria jest dla Ciebie, jeśli Twoja twarz z czasem straciła objętość: policzki się spłaszczyły, skronie zapadły, a kontur żuchwy stał się mniej wyraźny. Sprawdzi się również wtedy, gdy z natury masz płaskie kości policzkowe, cofniętą brodę lub delikatną asymetrię i chcesz subtelnie poprawić proporcje.",
        ],
      },
      description: {
        heading: "Na czym polega zabieg?",
        paragraphs: [
          "Wolumetria twarzy to uzupełnianie utraconej objętości i podparcia tkanek preparatem na bazie kwasu hialuronowego, czyli substancji naturalnie występującej w organizmie.",
          "Zaczynamy od konsultacji. Oglądam całą twarz, z przodu i z profilu, w spoczynku i w ruchu. Rozmawiamy o Twoich oczekiwaniach i sprawdzamy przeciwwskazania. Na tej podstawie dobieram okolice, technikę i ilość preparatu.",
          "W zależności od potrzeb zabieg może obejmować kości policzkowe i środkową część twarzy, brodę, linię żuchwy lub skronie. Często przyczyna leży gdzie indziej niż to, co widać w lustrze: odbudowa podparcia policzków potrafi na przykład złagodzić bruzdy między nosem a ustami.",
          "Preparat podaję igłą lub kaniulą, czyli cienką rurką z tępym końcem. Wolę zacząć od mniejszej ilości, bo zawsze można ją uzupełnić, gdy efekt się ustabilizuje.",
          "Trwałość efektu jest indywidualna i zależy m.in. od okolicy, zastosowanego preparatu, metabolizmu i stylu życia. Zazwyczaj efekt utrzymuje się od kilku miesięcy do ponad roku.",
        ],
      },
      preparation: {
        heading: "Przygotowanie",
        items: [
          "Na 2–3 dni przed zabiegiem zadbaj o odpowiednie nawodnienie organizmu.",
          "Na minimum 48 godzin przed zabiegiem nie pij alkoholu.",
          "Na minimum 48 godzin przed zabiegiem, o ile jest to możliwe i bezpieczne, unikaj leków przeciwbólowych i przeciwzapalnych z grupy NLPZ. Leków przyjmowanych na stałe nie odstawiaj samodzielnie.",
          "Powiedz mi o przyjmowanych lekach, chorobach, skłonności do opryszczki oraz wcześniejszych zabiegach z użyciem wypełniaczy.",
          "W przypadku infekcji, gorączki, złego samopoczucia lub antybiotykoterapii przełóż wizytę.",
          "W dniu zabiegu ogranicz kawę i napoje energetyczne oraz zrezygnuj z intensywnego wysiłku fizycznego.",
        ],
      },
      contraindications: {
        heading: "Przeciwwskazania",
        groups: [
          {
            heading: "Skóra",
            items: [
              "Aktywna opryszczka.",
              "Aktywne infekcje i stany zapalne w miejscu planowanego zabiegu.",
              "Łuszczyca i inne aktywne choroby skóry w miejscu zabiegu.",
              "Ziarniniakowe choroby skóry.",
              "Skłonność do powstawania bliznowców.",
            ],
          },
          {
            heading: "Zdrowie",
            items: [
              "Ciąża i okres karmienia piersią.",
              "Infekcja, przeziębienie lub osłabienie organizmu.",
              "Niewyrównana cukrzyca.",
              "Epilepsja oraz niektóre choroby psychiczne.",
              "Choroby autoimmunologiczne.",
              "Choroby nowotworowe.",
              "Zaburzenia krzepnięcia krwi.",
              "Nadwrażliwość na kwas hialuronowy lub inny składnik preparatu.",
            ],
          },
          {
            heading: "Leki i zabiegi",
            items: [
              "Przyjmowanie leków przeciwzakrzepowych i innych zwiększających ryzyko krwawienia.",
              "Trwająca antybiotykoterapia.",
              "Leczenie izotretynoiną.",
              "Stały wypełniacz w miejscu planowanego zabiegu.",
            ],
          },
          {
            heading: "Pozostałe",
            items: [
              "Wiek poniżej 18 lat.",
              "Dysmorfofobia.",
              "Nierealistyczne oczekiwania wobec efektu zabiegu.",
            ],
          },
        ],
      },
      recovery: {
        heading: "Reakcje pozabiegowe",
        paragraphs: [
          "Obrzęk i tkliwość utrzymują się zwykle od kilku dni do tygodnia. Po zabiegu w okolicy policzków i żuchwy możesz odczuwać dyskomfort przy żuciu.",
          "Preparat układa się w tkankach stopniowo, dlatego efekt końcowy oceniamy po około 2–4 tygodniach.",
          "Jeśli ból się nasila, skóra staje się blada, sina lub marmurkowa albo pojawiają się zaburzenia widzenia, skontaktuj się ze mną natychmiast. Jeśli nie możesz się dodzwonić, nie czekaj i od razu poszukaj pomocy medycznej. Takie sytuacje są rzadkie, ale wymagają szybkiej reakcji.",
        ],
        symptomsHeading: "Najczęstsze objawy",
        symptoms: [
          "Obrzęk.",
          "Zaczerwienienie skóry.",
          "Siniaki i krwiaki.",
          "Tkliwość w miejscach wkłuć.",
          "Uczucie napięcia.",
          "Dyskomfort przy żuciu.",
          "Przejściowe nierówności lub zgrubienia.",
        ],
      },
      aftercare: {
        heading: "Zalecenia pozabiegowe",
        stages: {
          firstTwoDays: [
            "Przez minimum 24 godziny nie nakładaj makijażu w miejscu zabiegu.",
            "Przez minimum 24–48 godzin nie pij alkoholu.",
          ],
          untilHealed: [
            "Nie masuj i nie uciskaj miejsca zabiegu.",
            "Przez kilka dni unikaj spania na twarzy i intensywnych treningów.",
            "Dbaj o higienę: zmień ręcznik do twarzy i poszewkę na poduszkę.",
            "Bez konsultacji nie przyjmuj leków zwiększających ryzyko krwawienia (np. aspiryny, ibuprofenu).",
            "Przez minimum 2 tygodnie unikaj sauny, solarium i intensywnego nagrzewania twarzy.",
          ],
        },
        contactQuestion: "Masz wątpliwości w trakcie gojenia?",
      },

      faqs: [
        {
          question: "Czy po wolumetrii będę wyglądać naturalnie?",
          answer:
            "Taki jest cel zabiegu. Patrzę na proporcje całej twarzy, a nie na pojedynczą bruzdę, i wolę zacząć od mniejszej ilości preparatu. Jeśli uznam, że zabieg Ci nie pomoże, powiem Ci o tym wprost.",
        },
        {
          question: "Czym wolumetria różni się od stymulatorów tkankowych?",
          answer:
            "Wolumetria uzupełnia objętość i podparcie w konkretnych miejscach twarzy. Stymulatory tkankowe wspierają regenerację i poprawiają jakość skóry: jej napięcie, elastyczność i gęstość.",
        },
        {
          question: "Kiedy zobaczę ostateczny efekt?",
          answer:
            "Zmiana jest widoczna od razu, ale początkowo towarzyszy jej obrzęk. Efekt końcowy oceniamy po około 2–4 tygodniach, gdy obrzęk ustąpi, a preparat ułoży się w tkankach.",
        },
        {
          question: "Jak długo utrzymuje się efekt?",
          answer:
            "Zazwyczaj od kilku miesięcy do ponad roku. Zależy to między innymi od okolicy, zastosowanego preparatu, metabolizmu i stylu życia.",
        },
      ],
    },
    {
      slug: "makijaz-permanentny-brwi",
      title: "Makijaż permanentny brwi",
      shortDescription:
        "Naturalnie podkreślone brwi, dopasowane do rysów twarzy i typu urody. Indywidualny dobór kształtu, koloru i techniki to klucz do perfekcyjnego efektu.",
      duration: "2–3 godziny",
      price: "800 zł",
      recoveryTime: "14 dni",
      sessionCount: "2",
      imageAlt: "Makijaż permanentny brwi.",
      procedureVideo: {
        src: "/video/brows-pmu.mp4",
        title: "Makijaż permanentny brwi w praktyce",
        description:
          "Zobacz krótki fragment pigmentacji i poznaj zabieg z bliska.",
      },
      forWho: {
        heading: "Dla kogo jest zabieg?",
        paragraphs: [
          "Zabieg przeznaczony jest dla osób, które chcą podkreślić naturalny kształt brwi, poprawić ich proporcje oraz nadać im bardziej wyrazisty i uporządkowany wygląd. Makijaż permanentny sprawdzi się również u osób, które mają rzadkie, jasne lub asymetryczne brwi i chcą optycznie nadać im większą gęstość oraz odpowiednio zdefiniować ich kształt.",
        ],
      },
      description: {
        heading: "Na czym polega zabieg?",
        paragraphs: [
          "Makijaż permanentny brwi polega na wprowadzeniu pigmentu do powierzchownych warstw skóry przy pomocy jednorazowego kartridżu.",
          "Przed rozpoczęciem pigmentacji wykonywany jest szczegółowy rysunek wstępny, który pozwala określić odpowiedni kształt, proporcje oraz dopasowanie brwi do rysów twarzy. Po zaakceptowaniu projektu dobierany jest odpowiedni odcień pigmentu, a następnie wykonywana jest właściwa pigmentacja.",
          "Po zabiegu kolor brwi może być początkowo bardziej intensywny. W trakcie gojenia pigment stopniowo jaśnieje i stabilizuje się, tworząc bardziej naturalny efekt.",
          "Makijaż permanentny brwi wymaga 2 zabiegów, ponieważ podczas gojenia skóra przyjmuje pigment nierównomiernie. Po kilku tygodniach wykonywane jest dopigmentowanie, które wyrównuje kolor i utrwala efekt.",
        ],
      },
      preparation: {
        heading: "Przygotowanie",
        items: [
          "Na minimum 48 godzin przed zabiegiem należy unikać spożywania alkoholu oraz, jeśli jest to możliwe i bezpieczne, leków mogących zwiększać ryzyko krwawienia.",
          "Na kilka dni przed zabiegiem należy unikać intensywnego opalania oraz korzystania z solarium.",
          "Przed zabiegiem należy zadbać o odpowiednie nawodnienie organizmu.",
          "W dniu pigmentacji zaleca się ograniczenie kawy oraz napojów energetycznych.",
          "Nie należy wykonywać intensywnych peelingów ani stosować silnie złuszczających preparatów w obrębie brwi przed zabiegiem.",
          "Skóra w miejscu pigmentacji powinna być zdrowa, bez ran, podrażnień, aktywnych stanów zapalnych i innych zmian.",
        ],
      },
      contraindications: {
        heading: "Przeciwwskazania",
        groups: [
          {
            heading: "Skóra",
            items: [
              "Aktywne infekcje i stany zapalne skóry w miejscu wykonywania zabiegu.",
              "Choroby skóry w aktywnej fazie.",
              "Uszkodzenia, rany lub podrażnienia skóry w miejscu pigmentacji.",
              "Skłonność do powstawania bliznowców.",
            ],
          },
          {
            heading: "Leki i zabiegi",
            items: [
              "Przyjmowanie leków przeciwzakrzepowych.",
              "Terapia doustnymi antybiotykami.",
              "Świeżo wykonane zabiegi kosmetologiczne lub medycyny estetycznej w obrębie brwi.",
            ],
          },
          {
            heading: "Zdrowie",
            items: [
              "Ciąża.",
              "Aktywne infekcje organizmu.",
              "Choroby autoimmunologiczne.",
              "Zaburzenia krzepnięcia krwi.",
              "Choroby nowotworowe.",
              "Niewyrównana cukrzyca.",
              "Epilepsja.",
              "Alergia lub nadwrażliwość na składniki stosowanych preparatów.",
            ],
          },
          {
            heading: "Pozostałe",
            items: [
              "Wiek poniżej 18. roku życia.",
              "Nierealistyczne oczekiwania wobec efektu zabiegu.",
            ],
          },
        ],
      },
      recovery: {
        heading: "Reakcje pozabiegowe",
        paragraphs: [
          "Bezpośrednio po zabiegu skóra w okolicy brwi może być lekko zaczerwieniona, podrażniona lub obrzęknięta, a pigment może wydawać się znacznie intensywniejszy niż kolor docelowy.",
          "W kolejnych dniach rozpoczyna się proces regeneracji i delikatnego złuszczania naskórka. Kolor stopniowo się rozjaśnia, a jego ostateczny wygląd stabilizuje się wraz z zakończeniem procesu gojenia. Czas i sposób gojenia mogą różnić się w zależności od rodzaju skóry oraz indywidualnych predyspozycji.",
        ],
        symptomsHeading: "Najczęstsze objawy",
        symptoms: [
          "Delikatny obrzęk.",
          "Zaczerwienienie skóry.",
          "Podrażnienie.",
          "Uczucie napięcia skóry.",
          "Delikatne pieczenie lub szczypanie.",
          "Tkliwość w miejscu pigmentacji.",
          "Początkowo bardzo intensywny kolor brwi.",
          "Suchość skóry.",
          "Delikatne złuszczanie naskórka.",
          "Niewielkie strupki podczas procesu gojenia.",
          "Nierównomierne złuszczanie pigmentu w trakcie regeneracji.",
          "Możliwość wystąpienia reakcji alergicznej na składniki preparatów.",
          "W przypadku nieprzestrzegania zasad higieny istnieje ryzyko wystąpienia infekcji.",
        ],
      },
      aftercare: {
        heading: "Zalecenia pozabiegowe",
        stages: {
          firstTwoDays: ["Przez minimum 24–48 godzin nie pij alkoholu."],
          untilHealed: [
            "Trzeciego dnia możesz delikatnie posmarować brwi wazeliną.",
            "Nie dotykaj brwi bez wcześniejszego umycia rąk.",
            "Nie zdrapuj ani nie odrywaj skórek i strupków.",
            "Unikaj basenu, sauny i intensywnego wysiłku fizycznego.",
            "Przez minimum 2 tygodnie zrezygnuj z opalania i solarium.",
            "Nie nakładaj makijażu na pigmentowany obszar.",
            "Nie stosuj peelingów, kosmetyków złuszczających ani drażniących w okolicy brwi.",
            "Nie wykonuj innych zabiegów w obrębie brwi.",
          ],
          afterHealing: ["Chroń brwi przed słońcem kremem z SPF 50."],
        },
        contactQuestion: "Masz wątpliwości w trakcie gojenia?",
      },

      faqs: [
        {
          question: "Jak dobierany jest kształt brwi?",
          answer:
            "Przed pigmentacją wykonywany jest szczegółowy rysunek wstępny, który pozwala określić kształt, proporcje i dopasowanie brwi do rysów twarzy.",
        },
        {
          question: "Czy kolor brwi od razu po zabiegu jest ostateczny?",
          answer:
            "Po zabiegu kolor może być początkowo bardziej intensywny. W trakcie gojenia pigment stopniowo jaśnieje i stabilizuje się.",
        },
        {
          question: "Jakie reakcje mogą wystąpić podczas gojenia?",
          answer:
            "Może wystąpić zaczerwienienie, obrzęk, suchość i delikatne złuszczanie naskórka. Czas i sposób gojenia różnią się w zależności od skóry i indywidualnych predyspozycji.",
        },
      ],
    },
    {
      slug: "modelowanie-ust",
      title: "Modelowanie ust",
      shortDescription:
        "Powiększanie i modelowanie ust w Szczecinie: pełniejsze, symetryczne usta z zachowaniem proporcji twarzy i naturalnego efektu.",
      duration: "50 minut",
      price: "700 zł",
      recoveryTime: "2–7 dni",
      sessionCount: "1",
      finalEffectTime: "4–5 tyg.",
      imageAlt: "Zdjęcie ust związane z zabiegiem modelowania.",
      seoTitle: "Powiększanie i modelowanie ust w Szczecinie",
      forWho: {
        heading: "Dla kogo jest zabieg?",
        paragraphs: [
          "Modelowanie ust, czyli powiększanie ust kwasem hialuronowym, to zabieg przeznaczony dla osób, które chcą subtelnie podkreślić naturalne piękno swoich ust, poprawić ich proporcje lub przywrócić im utraconą objętość. Sprawdzi się zarówno u osób z naturalnie wąskimi ustami, jak i tych, które zauważają asymetrię, niewyraźny kontur czerwieni wargowej czy utratę jędrności i objętości związanej z upływem czasu.",
        ],
      },
      description: {
        heading: "Na czym polega zabieg",
        paragraphs: [
          "To zabieg, którego celem jest poprawa kształtu, proporcji oraz objętości ust z zachowaniem naturalnej harmonii.",
          "Zabieg wykonywany jest z wykorzystaniem preparatu na bazie kwasu hialuronowego – substancji naturalnie występującej w organizmie, odpowiedzialnej m.in. za utrzymanie odpowiedniego poziomu nawilżenia i objętości tkanek.",
          "Każdy zabieg poprzedzony jest szczegółową konsultacją, podczas której analizowane są proporcje ust, oczekiwania pacjentki oraz ewentualne przeciwwskazania. Na tej podstawie dobierana jest odpowiednia technika oraz ilość preparatu, tak aby uzyskany efekt był dopasowany indywidualnie do oczekiwań pacjentki.",
          "W zależności od potrzeb zabieg może obejmować delikatne zwiększenie objętości, podkreślenie konturu czerwieni wargowej, poprawę symetrii, modelowanie łuku Kupidyna czy przywrócenie utraconej objętości.",
          "Bezpośrednio po zabiegu może wystąpić przejściowy obrzęk, zaczerwienienie lub niewielkie zasinienie w miejscu podania preparatu. Jest to naturalna reakcja tkanek na zabieg. Ostateczny efekt ocenia się po ustąpieniu obrzęku i pełnym ułożeniu preparatu w tkankach, zazwyczaj po około 3–4 tygodniach.",
          "Trwałość efektu jest indywidualna i zależy m.in. od zastosowanego preparatu, metabolizmu organizmu, stylu życia oraz indywidualnych predyspozycji. Zazwyczaj efekt utrzymuje się przez kilka do kilkunastu miesięcy.",
        ],
      },
      preparation: {
        heading: "Przygotowanie",
        ordered: true,
        items: [
          "Na 2–3 dni przed zabiegiem zadbaj o regularne picie wody – około 2–3 litrów dziennie.",
          "Nie spożywaj alkoholu minimum 24–48 godzin przed planowanym zabiegiem.",
          "Na minimum 48 godzin przed zabiegiem, o ile jest to możliwe i bezpieczne, unikaj leków przeciwbólowych i przeciwzapalnych z grupy NLPZ.",
          "Przy tendencji do opryszczki należy przyjąć heviran w dawce 600–800 mg / dziennie przez ok 3 dni przed zabiegiem.",
          "Po zakończeniu antybiotykoterapii warto odczekać do pełnego powrotu do zdrowia i skonsultować termin zabiegu. W przypadku infekcji, gorączki lub złego samopoczucia zabieg należy przełożyć.",
          "Zrezygnuj z kawy, napojów energetycznych oraz intensywnego wysiłku fizycznego bezpośrednio przed wizytą.",
        ],
      },
      contraindications: {
        heading: "Przeciwwskazania",
        groups: [
          {
            heading: "Skóra",
            items: [
              "Aktywna opryszczka",
              "Stany zapalne w miejscu wykonywania zabiegu (zmiany ropne)",
              "Łuszczyca i inne aktywne choroby skóry w miejscu zabiegu",
              "Ziarniniakowe zapalenie skóry",
              "Skłonność do powstawania bliznowców – przeciwwskazanie względne/indywidualna kwalifikacja",
            ],
          },
          {
            heading: "Zdrowie",
            items: [
              "Ciąża i karmienie piersią",
              "Infekcja, przeziębienie lub osłabienie organizmu",
              "Cukrzyca, szczególnie niewyrównana",
              "Epilepsja oraz niektóre choroby psychiczne",
              "Czynne choroby autoimmunologiczne",
              "Choroby nowotworowe – wymagana indywidualna kwalifikacja",
              "Nadwrażliwość na kwas hialuronowy lub którykolwiek ze składników wypełniacza",
            ],
          },
          {
            heading: "Leki i zabiegi",
            items: [
              "Leczenie przeciwkrzepliwe i zaburzenia krzepliwości krwi",
              "Przyjmowanie leków zwiększających ryzyko krwawienia, w szczególności ASA i NLPZ",
              "Izotretynoina (Izotek) – w trakcie leczenia",
              "Aktywne leczenie antybiotykiem lub trwająca infekcja",
              "Stały wypełniacz w miejscu planowanego zabiegu (np. Aquamid)",
              "Inne istotne choroby lub przyjmowane leki mogące mieć wpływ na bezpieczeństwo zabiegu",
            ],
          },
          {
            heading: "Pozostałe",
            items: [
              "Dysmorfofobia i nierealistyczne oczekiwania dotyczące efektu zabiegu",
            ],
          },
        ],
      },
      recovery: {
        heading: "Reakcje pozabiegowe",
        paragraphs: [
          "Techniki iniekcji stosowane podczas zabiegu nie są mocno traumatyczne dla tkanek. Po zabiegu może jednak wystąpić przejściowy obrzęk i tkliwość.",
          "Preparat stabilizuje się w tkankach w kolejnych tygodniach, dlatego efekt końcowy oceniamy po około 4–5 tygodniach od zabiegu.",
          "Do około 2 tygodni mogą być wyczuwalne niewielkie nierówności lub zgrubienia, które w większości przypadków ustępują samoistnie.",
        ],
        symptomsHeading: "Najczęstsze objawy",
        symptoms: [
          "opuchlizna,",
          "siniaki,",
          "krwiaki,",
          "tkliwość w miejscach wkłuć,",
          "uczucie napięcia,",
          "przejściowe nierówności lub zgrubienia.",
        ],
      },
      aftercare: {
        heading: "Zalecenia pozabiegowe",
        stages: {
          firstTwoDays: [
            "Przez minimum 24 godziny nie dotykaj i nie maluj ust.",
            "W dniu zabiegu unikaj bardzo gorących i pikantnych potraw oraz napojów.",
            "Przez minimum 24–48 godzin nie pij alkoholu.",
          ],
          untilHealed: [
            "Dbaj o higienę okolicy ust. Zmień ręcznik do twarzy na czysty lub jednorazowy oraz poszewkę na poduszkę.",
            "Regularnie nawilżaj usta zaleconym preparatem.",
            "Nie układaj ust w „dziubek”, nie pocieraj warg o siebie, nie zagryzaj ich, nie masuj ani nie uciskaj.",
            "Przez kilka dni unikaj spania w pozycji, w której uciskasz usta.",
            "Bez konsultacji nie przyjmuj leków przeciwbólowych i przeciwzapalnych zwiększających ryzyko krwawienia (np. aspiryny, ibuprofenu).",
            "Przez minimum 2 tygodnie unikaj sauny, solarium i intensywnego nagrzewania okolicy ust.",
          ],
        },
        contactQuestion: "Masz wątpliwości w trakcie gojenia?",
      },

      faqs: [
        {
          question: "Na czym polega modelowanie ust?",
          answer:
            "To zabieg, którego celem jest poprawa kształtu, proporcji oraz objętości ust z zachowaniem naturalnej harmonii.",
        },
        {
          question: "Czy modelowanie ust to to samo co powiększanie ust?",
          answer:
            "Tak, to ten sam zabieg wykonywany preparatem na bazie kwasu hialuronowego. Może obejmować delikatne zwiększenie objętości, ale także podkreślenie konturu, poprawę symetrii czy proporcji ust, dlatego mówimy o modelowaniu, a nie tylko powiększaniu.",
        },
        {
          question: "Kiedy można ocenić ostateczny efekt?",
          answer:
            "Efekt końcowy ocenia się po ustąpieniu obrzęku i ułożeniu preparatu w tkankach. Preparat stabilizuje się w kolejnych tygodniach.",
        },
        {
          question: "Jak długo utrzymuje się efekt modelowania?",
          answer:
            "Trwałość zależy między innymi od zastosowanego preparatu, metabolizmu, stylu życia i indywidualnych predyspozycji; zazwyczaj efekt utrzymuje się przez kilka do kilkunastu miesięcy.",
        },
      ],
    },
    {
      slug: "makijaz-permanentny-ust",
      title: "Makijaż permanentny ust",
      shortDescription:
        "Podkreślenie naturalnego koloru i kształtu ust, z efektem dopasowanym do urody. Subtelne podkreślenie, które dodaje ustom harmonii i wyrazistości.",
      duration: "2–3 godziny",
      price: "800 zł",
      recoveryTime: "7–14 dni",
      sessionCount: "2",
      imageAlt: "Makijaż permanentny ust.",
      forWho: {
        heading: "Dla kogo jest zabieg?",
        paragraphs: [
          "Zabieg przeznaczony jest dla osób, które chcą podkreślić naturalny kształt ust, wyrównać ich kolor oraz nadać im bardziej wyrazisty i estetyczny wygląd. Makijaż permanentny może być również dobrym rozwiązaniem dla osób, które chcą optycznie skorygować drobne asymetrie, podkreślić kontur ust oraz ograniczyć konieczność codziennego malowania.",
        ],
      },
      description: {
        heading: "Na czym polega zabieg?",
        paragraphs: [
          "Makijaż permanentny ust polega na wprowadzeniu odpowiednio dobranego pigmentu do powierzchownych warstw skóry za pomocą sterylnego kartridżu.",
          "Przed rozpoczęciem pigmentacji wykonywany jest rysunek wstępny, podczas którego ustalany jest kształt, proporcje oraz kolor dopasowany do oczekiwań klienta i jego naturalnej urody.",
          "Następnie pigment zostaje stopniowo wprowadzony w skórę, dzięki czemu usta zyskują bardziej wyraźny kontur oraz jednolity, naturalnie wyglądający kolor.",
          "Po zabiegu kolor może początkowo wydawać się intensywniejszy. Wraz z procesem gojenia pigment stopniowo jaśnieje, a ostateczny efekt stabilizuje się po pełnej regeneracji skóry.",
          "Makijaż permanentny ust wymaga 2 zabiegów, ponieważ podczas gojenia skóra przyjmuje pigment nierównomiernie. Po 4–6 tygodniach wykonywane jest dopigmentowanie, które wyrównuje kolor i utrwala efekt.",
        ],
      },
      preparation: {
        heading: "Przygotowanie",
        items: [
          "Na minimum 72 godziny przed zabiegiem należy unikać spożywania alkoholu oraz, jeśli jest to możliwe i bezpieczne, leków mogących zwiększać ryzyko krwawienia.",
          "2 dni przed zabiegiem zaleca sie przyjąć Heviran w dawce 400mg",
          "Przez kilka dni przed zabiegiem należy zadbać o odpowiednie nawodnienie organizmu.",
          "Na kilka dni przed pigmentacją należy unikać intensywnego opalania oraz korzystania z solarium.",
          "W dniu zabiegu zaleca się ograniczenie kawy i napojów energetycznych.",
          "Usta powinny być w dobrej kondycji – bez aktywnej opryszczki, pęknięć, ran czy innych zmian w miejscu wykonywania zabiegu.",
        ],
      },
      contraindications: {
        heading: "Przeciwwskazania",
        groups: [
          {
            heading: "Skóra",
            items: [
              "Aktywna opryszczka lub inne infekcje w obrębie ust.",
              "Stany zapalne i zmiany skórne w miejscu wykonywania zabiegu.",
              "Choroby skóry w aktywnej fazie.",
              "Uszkodzenia, rany lub podrażnienia skóry ust.",
              "Skłonność do powstawania bliznowców.",
            ],
          },
          {
            heading: "Leki i zabiegi",
            items: [
              "Przyjmowanie leków przeciwzakrzepowych.",
              "Przyjmowanie doustnych antybiotyków.",
              "Świeżo wykonane zabiegi medycyny estetycznej w obrębie ust.",
            ],
          },
          {
            heading: "Zdrowie",
            items: [
              "Ciąża i okres karmienia piersią.",
              "Aktywne infekcje organizmu.",
              "Choroby autoimmunologiczne.",
              "Zaburzenia krzepnięcia krwi.",
              "Choroby nowotworowe.",
              "Niewyrównana cukrzyca.",
              "Epilepsja.",
              "Alergia lub nadwrażliwość na składniki stosowanych preparatów.",
            ],
          },
          {
            heading: "Pozostałe",
            items: ["Nierealistyczne oczekiwania wobec efektu zabiegu."],
          },
        ],
      },
      recovery: {
        heading: "Reakcje pozabiegowe",
        paragraphs: [
          "Bezpośrednio po zabiegu usta mogą być lekko opuchnięte, zaczerwienione i bardziej intensywne. W kolejnych dniach pigment stopniowo blednie, a na powierzchni ust może pojawić się delikatne złuszczanie.",
          "Proces gojenia trwa zazwyczaj kilka dni, natomiast pełna stabilizacja koloru może trwać do miesiąca. Ostateczny rezultat może różnić się u poszczególnych osób i zależy m.in. od rodzaju skóry, zastosowanego pigmentu oraz indywidualnych procesów regeneracyjnych.",
        ],
        symptomsHeading: "Najczęstsze objawy",
        symptoms: [
          "Obrzęk ust.",
          "Zaczerwienienie.",
          "Uczucie napięcia skóry.",
          "Delikatne pieczenie lub szczypanie.",
          "Tkliwość i dyskomfort.",
          "Przejściowo intensywniejszy kolor pigmentu.",
          "Suchość ust.",
          "Delikatne złuszczanie naskórka.",
          "Niewielkie strupki podczas procesu gojenia.",
          "Nierównomierne złuszczanie pigmentu w trakcie regeneracji.",
          "Możliwość wystąpienia opryszczki u osób z predyspozycją.",
          "Reakcja alergiczna na składniki stosowanych preparatów.",
          "W przypadku nieprzestrzegania zasad higieny istnieje ryzyko wystąpienia infekcji.",
        ],
      },
      aftercare: {
        heading: "Zalecenia pozabiegowe",
        stages: {
          firstTwoDays: [
            "Przez minimum 48 godzin nie nakładaj makijażu na pigmentowany obszar.",
            "Przez minimum 24–48 godzin nie pij alkoholu.",
          ],
          untilHealed: [
            "Nie dotykaj ust bez umycia rąk.",
            "Nie usuwaj samodzielnie skórek ani strupków.",
            "Stosuj preparat do pielęgnacji ust po pigmentacji.",
            "Przez kilka dni unikaj gorących napojów oraz bardzo gorących, pikantnych i drażniących potraw.",
            "Nie używaj pomadek i kosmetyków do ust, które mogą podrażniać skórę, ani peelingów i produktów złuszczających.",
            "Unikaj basenu, sauny i intensywnego wysiłku fizycznego.",
            "Przez minimum 2 tygodnie zrezygnuj z opalania i solarium.",
          ],
          afterHealing: ["Stosuj na usta SPF 50."],
        },
        contactQuestion: "Pojawiła się opryszczka lub coś Cię niepokoi?",
      },

      faqs: [
        {
          question:
            "Czy kolor ust po zabiegu będzie od razu taki jak docelowy?",
          answer:
            "Kolor może początkowo wydawać się intensywniejszy. Wraz z procesem gojenia pigment stopniowo jaśnieje, a ostateczny efekt stabilizuje się po pełnej regeneracji skóry.",
        },
        {
          question: "Jak długo trwa stabilizacja koloru?",
          answer:
            "Proces gojenia trwa zazwyczaj kilka dni, natomiast pełna stabilizacja koloru może trwać do miesiąca.",
        },
        {
          question:
            "Czy przy skłonności do opryszczki należy o tym powiedzieć przed wizytą?",
          answer:
            "Tak. W przygotowaniu do zabiegu wskazano, że usta powinny być bez aktywnej opryszczki, a wśród możliwych reakcji wymieniono jej wystąpienie u osób z predyspozycją.",
        },
      ],
    },
    {
      slug: "mezoterapia-mikroiglowa",
      title: "Mezoterapia igłowa i mikroigłowa",
      shortDescription:
        "Intensywna pielęgnacja skóry od wewnątrz, ukierunkowana na poprawę nawilżenia, jędrności i promienności. Skóra, która wygląda zdrowo, świeżo i naturalnie.",
      duration: "60–90 minut",
      price: "350–600 zł",
      recoveryTime: "1–3 dni",
      sessionCount: "3–6",
      imageAlt: "Zabieg mezoterapii igłowej i mikroigłowej.",
      forWho: {
        heading: "Dla kogo jest zabieg?",
        paragraphs: [
          "Zabieg przeznaczony jest dla osób, które chcą poprawić kondycję, wygląd oraz jakość skóry. Mezoterapia może być stosowana w celu intensywnego nawilżenia, poprawy jędrności i elastyczności skóry, zmniejszenia widoczności drobnych zmarszczek oraz poprawy jej kolorytu.",
          "Zabieg może być wykonywany również jako element terapii skóry wymagającej regeneracji, odżywienia i pobudzenia naturalnych procesów odnowy.",
        ],
      },
      description: {
        heading: "Na czym polega zabieg?",
        paragraphs: [
          "Mezoterapia polega na dostarczeniu odpowiednio dobranych substancji aktywnych w obręb skóry. W zależności od wybranej metody preparat może być podawany za pomocą cienkiej igły bezpośrednio do skóry właściwej lub wprowadzany poprzez wykonanie kontrolowanych mikronakłuć.",
          "Mezoterapia igłowa pozwala na precyzyjne podanie preparatu w wybrane obszary skóry. Mezoterapia mikroigłowa wykorzystuje natomiast serię mikronakłuć, które pobudzają naturalne procesy regeneracyjne skóry oraz zwiększają jej zdolność do odnowy.",
          "W zależności od zastosowanego preparatu i indywidualnych potrzeb skóry zabieg może mieć działanie przede wszystkim nawilżające, odżywcze, regenerujące, rozświetlające lub poprawiające jej napięcie i elastyczność.",
        ],
      },
      preparation: {
        heading: "Przygotowanie",
        items: [
          "Na minimum 72 godziny przed zabiegiem należy unikać alkoholu oraz, jeśli jest to możliwe i bezpieczne, leków mogących zwiększać ryzyko krwawienia.",
          "Od zakończenia antybiotykoterapii powinny upłynąć co najmniej 2 tygodnie.",
          "Na kilka dni przed zabiegiem należy zadbać o odpowiednie nawodnienie organizmu.",
          "Przed zabiegiem należy unikać intensywnego opalania oraz korzystania z solarium.",
          "Na kilka dni przed zabiegiem nie należy wykonywać silnych peelingów ani stosować preparatów o intensywnym działaniu złuszczającym.",
          "W dniu zabiegu zaleca się ograniczenie kawy oraz napojów energetycznych.",
          "Skóra w miejscu wykonywania zabiegu powinna być zdrowa, bez aktywnych stanów zapalnych, ran czy podrażnień.",
        ],
      },
      contraindications: {
        heading: "Przeciwwskazania",
        groups: [
          {
            heading: "Skóra",
            items: [
              "Aktywne infekcje i stany zapalne skóry o podłożu bakteryjnym, wirusowym lub grzybiczym.",
              "Choroby skóry w aktywnej fazie.",
              "Aktywna opryszczka.",
              "Stany zapalne lub uszkodzenia skóry w miejscu planowanego zabiegu.",
              "Skłonność do powstawania bliznowców.",
            ],
          },
          {
            heading: "Leki i zabiegi",
            items: [
              "Przyjmowanie leków przeciwzakrzepowych.",
              "Przyjmowanie niesteroidowych leków przeciwzapalnych.",
              "Trwająca antybiotykoterapia doustna.",
              "Świeżo wykonane zabiegi medycyny estetycznej lub kosmetologiczne w miejscu planowanego zabiegu.",
            ],
          },
          {
            heading: "Zdrowie",
            items: [
              "Ciąża i okres karmienia piersią.",
              "Choroby autoimmunologiczne.",
              "Zaburzenia krzepnięcia krwi.",
              "Choroby nowotworowe.",
              "Niewyrównana cukrzyca.",
              "Epilepsja.",
              "Wybrane choroby psychiczne.",
              "Alergia lub nadwrażliwość na składniki stosowanego preparatu.",
            ],
          },
          {
            heading: "Pozostałe",
            items: ["Nierealistyczne oczekiwania wobec efektów terapii."],
          },
        ],
      },
      recovery: {
        heading: "Reakcje pozabiegowe",
        paragraphs: [
          "Bezpośrednio po zabiegu skóra może być zaczerwieniona, lekko obrzęknięta i bardziej wrażliwa. W przypadku mezoterapii igłowej mogą pojawić się niewielkie ślady po wkłuciach, natomiast po mezoterapii mikroigłowej typowe jest przejściowe zaczerwienienie oraz uczucie ciepła lub pieczenia skóry.",
          "Czas regeneracji zależy od zastosowanej metody, intensywności zabiegu, rodzaju preparatu oraz indywidualnych właściwości skóry. Efekty terapii mogą pojawiać się stopniowo wraz z zachodzącymi procesami regeneracyjnymi.",
        ],
        symptomsHeading: "Najczęstsze objawy",
        symptoms: [
          "Zaczerwienienie skóry.",
          "Delikatny obrzęk.",
          "Podrażnienie.",
          "Uczucie ciepła lub pieczenia.",
          "Tkliwość skóry.",
          "Niewielki ból w miejscu wkłuć.",
          "Drobne siniaki lub krwiaki.",
          "Widoczne punkty po wkłuciach.",
          "Uczucie napięcia skóry.",
          "Przejściowa suchość skóry.",
          "Delikatne złuszczanie naskórka.",
          "Reakcje alergiczne na składniki preparatu.",
          "W przypadku nieprzestrzegania zasad higieny istnieje ryzyko wystąpienia infekcji.",
        ],
      },
      aftercare: {
        heading: "Zalecenia pozabiegowe",
        stages: {
          firstTwoDays: [
            "Przez minimum 24 godziny nie nakładaj makijażu w miejscu zabiegu.",
            "Przez minimum 24 godziny unikaj intensywnego wysiłku fizycznego.",
            "Przez minimum 24–48 godzin nie pij alkoholu.",
          ],
          untilHealed: [
            "Nie dotykaj i nie pocieraj skóry po zabiegu.",
            "Dbaj o higienę skóry, używaj czystego ręcznika i poszewki.",
            "Stosuj delikatne kosmetyki do regeneracji skóry.",
            "Przez kilka dni unikaj sauny, gorących kąpieli i innego intensywnego nagrzewania skóry.",
            "Zrezygnuj z basenu, peelingów i silnie złuszczających kosmetyków.",
            "Pij odpowiednio dużo wody.",
            "Jeśli nie ma potrzeby, nie stosuj leków przeciwzapalnych.",
            "Przez minimum 2 tygodnie zrezygnuj z opalania i solarium. Chroń skórę kremem z SPF 50.",
          ],
        },
        contactQuestion: "Masz wątpliwości w trakcie gojenia?",
      },

      faqs: [
        {
          question: "Czym różni się mezoterapia igłowa od mikroigłowej?",
          answer:
            "W mezoterapii igłowej preparat podawany jest cienką igłą bezpośrednio do skóry właściwej. Mezoterapia mikroigłowa wykorzystuje serię mikronakłuć pobudzających naturalne procesy regeneracyjne skóry.",
        },
        {
          question: "Jakie potrzeby skóry może wspierać mezoterapia?",
          answer:
            "W zależności od preparatu i potrzeb skóry zabieg może działać nawilżająco, odżywczo, regenerująco, rozświetlająco lub poprawiać napięcie i elastyczność.",
        },
        {
          question: "Jak długo trwa regeneracja skóry?",
          answer:
            "Czas regeneracji zależy od metody, intensywności zabiegu, rodzaju preparatu oraz indywidualnych właściwości skóry.",
        },
      ],
    },
    {
      slug: "stymulatory-tkankowe",
      title: "Stymulatory tkankowe",
      shortDescription:
        "Wsparcie naturalnych procesów regeneracji skóry, poprawa jej jędrności i elastyczności. Subtelne efekty, które podkreślają piękno i pomagają zachować świeży wygląd.",
      duration: "50 minut",
      price: "350–900 zł",
      recoveryTime: "1–3 dni",
      sessionCount: "1–3",
      imageAlt: "Zabieg stymulatorami tkankowymi.",
      heroImagePosition: "center 12%",
      forWho: {
        heading: "Dla kogo przeznaczony jest zabieg?",
        paragraphs: [
          "Zabieg przeznaczony jest dla osób, które chcą poprawić kondycję i wygląd skóry, zmniejszyć jej wiotkość oraz poprawić kontur twarzy. Stymulatory mogą być stosowane również w celu wygładzenia drobnych zmarszczek, poprawy gęstości i napięcia skóry, a także nadania jej bardziej zdrowego i świeżego wyglądu.",
        ],
      },
      description: {
        heading: "Na czym polega zabieg?",
        paragraphs: [
          "Stymulatory tkankowe znajdują zastosowanie w terapiach ukierunkowanych na poprawę jakości skóry i procesy regeneracyjne. Ich działanie opiera się na dostarczeniu do skóry odpowiednio dobranych substancji aktywnych, które wspierają naturalne procesy odnowy oraz produkcję kolagenu i elastyny.",
          "Preparat podawany jest za pomocą cienkiej igły bezpośrednio do skóry właściwej. Sam proces iniekcji powoduje kontrolowaną reakcję tkanek, która może dodatkowo pobudzać naturalne mechanizmy regeneracyjne. W zależności od zastosowanego preparatu uzyskuje się przede wszystkim efekt nawilżenia, poprawy napięcia i elastyczności, zagęszczenia oraz rozświetlenia skóry.",
        ],
      },
      preparation: {
        heading: "Przygotowanie",
        items: [
          "Na minimum 72 godziny przed zabiegiem należy unikać leków przeciwbólowych i przeciwzapalnych z grupy NLPZ oraz preparatów wpływających na krzepliwość krwi. Należy również zrezygnować ze spożywania alkoholu.",
          "Od zakończenia antybiotykoterapii powinny upłynąć co najmniej 2 tygodnie.",
          "Przez 2–3 dni poprzedzające zabieg należy zadbać o odpowiednie nawodnienie organizmu.",
          "W przypadku skłonności do powstawania siniaków można wcześniej skonsultować stosowanie preparatów wspierających naczynia krwionośne.",
          "W dniu zabiegu zaleca się ograniczenie kawy oraz napojów energetycznych.",
        ],
      },
      contraindications: {
        heading: "Przeciwwskazania",
        groups: [
          {
            heading: "Skóra",
            items: [
              "Aktywne infekcje i choroby skóry o podłożu bakteryjnym, wirusowym lub grzybiczym.",
              "Aktywna opryszczka.",
              "Aktywne stany zapalne w miejscu planowanego zabiegu.",
              "Ziarniniakowe choroby skóry.",
              "Skłonność do powstawania bliznowców.",
            ],
          },
          {
            heading: "Leki i zabiegi",
            items: [
              "Przyjmowanie leków przeciwzakrzepowych.",
              "Przyjmowanie niesteroidowych leków przeciwzapalnych.",
              "Trwająca antybiotykoterapia doustna.",
            ],
          },
          {
            heading: "Zdrowie",
            items: [
              "Ciąża i okres karmienia piersią.",
              "Choroby autoimmunologiczne.",
              "Wybrane choroby tkanki łącznej, m.in. RZS, MIZS, toczeń rumieniowaty, twardzina układowa, zapalenie skórno-mięśniowe oraz zapalenie naczyń.",
              "Zaburzenia krzepnięcia krwi.",
              "Choroby nowotworowe.",
              "Epilepsja oraz niektóre choroby psychiczne.",
              "Nadwrażliwość lub uczulenie na składniki preparatu.",
            ],
          },
          {
            heading: "Pozostałe",
            items: [
              "Wiek poniżej 18 lat.",
              "Dysmorfofobia.",
              "Nierealistyczne oczekiwania wobec efektów zabiegu.",
            ],
          },
        ],
      },
      recovery: {
        heading: "Reakcje pozabiegowe",
        paragraphs: [
          "Czas utrzymywania się efektów może być różny u poszczególnych osób. Wpływ na rezultat mają m.in. rodzaj i kondycja skóry, zastosowany preparat, jego ilość i technika podania, a także indywidualne predyspozycje oraz styl życia.",
        ],
        symptomsHeading: "Najczęstsze objawy",
        symptoms: [
          "Delikatny obrzęk.",
          "Zaczerwienienie skóry.",
          "Przejściowe podrażnienie.",
          "Dyskomfort lub ból w miejscu wkłuć.",
          "Pieczenie lub uczucie rozpierania.",
          "Miejscowa reakcja zapalna.",
          "Zasinienia i krwiaki.",
          "Przejściowe uczucie napięcia skóry.",
          "Reakcje alergiczne.",
          "Przejściowe przebarwienia.",
          "Wyczuwalne pod skórą depozyty preparatu.",
          "Widoczne niewielkie grudki lub depozyty w miejscu podania.",
          "W przypadku nieprzestrzegania zasad higieny i aseptyki istnieje również ryzyko wystąpienia infekcji.",
        ],
      },
      aftercare: {
        heading: "Zalecenia pozabiegowe",
        stages: {
          firstTwoDays: [
            "Przez minimum 24 godziny nie nakładaj makijażu w miejscu zabiegu.",
          ],
          untilHealed: [
            "Przez minimum 3 dni nie pij alkoholu.",
            "Utrzymuj miejsce iniekcji w czystości, wymień ręcznik i poszewkę na poduszkę.",
            "Pij więcej wody niż zwykle.",
            "Nie stosuj leków przeciwzapalnych bez wcześniejszej konsultacji. W razie bólu możesz przyjąć paracetamol.",
            "Przy skłonności do opryszczki możesz zastosować Heviran, a przy tendencji do obrzęków lub siniaków Aescin.",
            "Do pełnej regeneracji skóry ogranicz treningi, basen, depilację oraz peelingi i silnie złuszczające preparaty.",
            "Stosuj produkty do regeneracji bariery skóry.",
            "Przez minimum 2 tygodnie unikaj intensywnego nagrzewania organizmu, opalania i sauny. Chroń skórę kremem z SPF 50.",
          ],
        },
        contactQuestion:
          "Pojawiły się niepokojące objawy lub masz wątpliwości?",
      },

      faqs: [
        {
          question: "Jak działają stymulatory tkankowe?",
          answer:
            "Dostarczają do skóry odpowiednio dobrane substancje aktywne, które wspierają naturalne procesy odnowy oraz produkcję kolagenu i elastyny.",
        },
        {
          question: "Jakie efekty może wspierać zabieg?",
          answer:
            "W zależności od preparatu zabieg może wspierać nawilżenie, poprawę napięcia i elastyczności, zagęszczenie oraz rozświetlenie skóry.",
        },
        {
          question: "Od czego zależy utrzymywanie się efektów?",
          answer:
            "Wpływ mają między innymi rodzaj i kondycja skóry, zastosowany preparat, jego ilość i technika podania, indywidualne predyspozycje oraz styl życia.",
        },
      ],
    },
    {
      slug: "rf-radiofrekwencja",
      title: "Radiofrekwencja mikroigłowa",
      shortDescription:
        "Połączenie mikronakłuwania i energii fal radiowych, wspierające regenerację oraz poprawę jędrności skóry. Skóra gładsza, bardziej napięta i pełna blasku.",
      duration: "60–90 minut",
      price: "350–700 zł",
      recoveryTime: "3–7 dni",
      sessionCount: "3–4",
      imageAlt: "Zabieg radiofrekwencji mikroigłowej.",
      forWho: {
        heading: "Dla kogo jest zabieg?",
        paragraphs: [
          "Zabieg przeznaczony jest dla osób, które chcą poprawić jędrność, napięcie i elastyczność skóry oraz zmniejszyć widoczność drobnych zmarszczek. Radiofrekwencja mikroigłowa może być stosowana również w celu poprawy struktury i gęstości skóry, redukcji widoczności blizn oraz poprawy ogólnego wyglądu i kondycji skóry.",
        ],
      },
      description: {
        heading: "Na czym polega zabieg?",
        paragraphs: [
          "Radiofrekwencja mikroigłowa łączy działanie mikronakłuć z energią fal radiowych. Podczas zabiegu cienkie igły wprowadzane są na określoną głębokość skóry, a następnie energia RF przekazywana jest bezpośrednio w obrębie tkanek.",
          "Kontrolowane mikronakłucia oraz działanie energii cieplnej pobudzają naturalne procesy regeneracyjne skóry i wspierają przebudowę włókien kolagenowych oraz elastynowych. W efekcie skóra może stać się bardziej napięta, jędrna i wygładzona, a jej struktura ulega stopniowej poprawie.",
        ],
      },
      preparation: {
        heading: "Przygotowanie",
        items: [
          "Na minimum 72 godziny przed zabiegiem należy unikać spożywania alkoholu oraz, jeśli jest to możliwe i bezpieczne, leków mogących zwiększać ryzyko krwawienia.",
          "Od zakończenia antybiotykoterapii powinny upłynąć co najmniej 2 tygodnie.",
          "Przez kilka dni przed zabiegiem należy zadbać o odpowiednie nawodnienie organizmu.",
          "Należy unikać intensywnego opalania oraz korzystania z solarium przed zabiegiem.",
          "Na kilka dni przed zabiegiem nie należy wykonywać silnych peelingów ani stosować intensywnie złuszczających preparatów.",
          "W dniu zabiegu zaleca się ograniczenie kawy oraz napojów energetycznych.",
          "Skóra w miejscu wykonywania zabiegu powinna być zdrowa, bez ran, aktywnych stanów zapalnych i podrażnień.",
        ],
      },
      contraindications: {
        heading: "Przeciwwskazania",
        groups: [
          {
            heading: "Skóra",
            items: [
              "Aktywne infekcje i stany zapalne skóry.",
              "Choroby skóry w aktywnej fazie.",
              "Aktywna opryszczka w miejscu zabiegu.",
              "Uszkodzenia, rany lub podrażnienia skóry w miejscu zabiegu.",
              "Skłonność do powstawania bliznowców.",
            ],
          },
          {
            heading: "Zdrowie",
            items: [
              "Ciąża i okres karmienia piersią.",
              "Choroby autoimmunologiczne.",
              "Choroby nowotworowe.",
              "Zaburzenia krzepnięcia krwi.",
              "Niewyrównana cukrzyca.",
              "Epilepsja.",
              "Alergia lub nadwrażliwość na stosowane preparaty.",
            ],
          },
          {
            heading: "Implanty",
            items: [
              "Wszczepiony rozrusznik serca lub inne aktywne implanty elektroniczne.",
              "Implanty metalowe w obszarze poddawanym zabiegowi.",
            ],
          },
          {
            heading: "Leki i zabiegi",
            items: [
              "Przyjmowanie leków przeciwzakrzepowych.",
              "Trwająca antybiotykoterapia doustna.",
              "Świeżo wykonane zabiegi medycyny estetycznej lub kosmetologiczne w obszarze zabiegowym.",
            ],
          },
          {
            heading: "Pozostałe",
            items: ["Nierealistyczne oczekiwania wobec efektów zabiegu."],
          },
        ],
      },
      recovery: {
        heading: "Reakcje pozabiegowe",
        paragraphs: [
          "Bezpośrednio po zabiegu skóra może być zaczerwieniona, lekko obrzęknięta i bardziej wrażliwa. Może pojawić się również uczucie ciepła, pieczenia lub napięcia.",
          "W kolejnych dniach może wystąpić delikatne złuszczanie naskórka. Czas regeneracji zależy m.in. od intensywności zabiegu, zastosowanych parametrów oraz indywidualnych właściwości skóry. Efekty przebudowy skóry pojawiają się stopniowo wraz z zachodzącymi procesami regeneracyjnymi.",
        ],
        symptomsHeading: "Najczęstsze objawy",
        symptoms: [
          "Zaczerwienienie skóry.",
          "Delikatny obrzęk.",
          "Uczucie ciepła.",
          "Pieczenie lub szczypanie.",
          "Podrażnienie i tkliwość skóry.",
          "Uczucie napięcia.",
          "Drobne punkty lub ślady po wkłuciach.",
          "Niewielkie siniaki lub krwiaki.",
          "Suchość skóry.",
          "Delikatne złuszczanie naskórka.",
          "Przejściowa nadwrażliwość skóry.",
          "Przebarwienia lub odbarwienia skóry.",
          "W przypadku nieprzestrzegania zasad higieny istnieje ryzyko wystąpienia infekcji.",
        ],
      },
      aftercare: {
        heading: "Zalecenia pozabiegowe",
        stages: {
          firstTwoDays: [
            "Przez minimum 24 godziny nie nakładaj makijażu w miejscu zabiegu.",
            "Przez minimum 24–48 godzin unikaj intensywnego wysiłku fizycznego i alkoholu.",
          ],
          untilHealed: [
            "Nie dotykaj, nie pocieraj i nie drap skóry po zabiegu.",
            "Dbaj o higienę skóry, używaj czystego ręcznika i poszewki.",
            "Stosuj delikatne preparaty do regeneracji i odbudowy bariery skóry.",
            "Przez kilka dni unikaj sauny, gorących kąpieli i innego intensywnego nagrzewania skóry.",
            "Zrezygnuj z basenu, peelingów i silnie złuszczających preparatów.",
            "Nie stosuj produktów z retinoidami, kwasami ani innymi silnie działającymi substancjami.",
            "Pij odpowiednio dużo wody.",
            "Przez minimum 2 tygodnie zrezygnuj z opalania i solarium. Codziennie stosuj ochronę przeciwsłoneczną SPF 50.",
          ],
        },
        contactQuestion: "Masz wątpliwości w trakcie gojenia?",
      },

      faqs: [
        {
          question: "Na czym polega radiofrekwencja mikroigłowa?",
          answer:
            "Zabieg łączy mikronakłucia z energią fal radiowych, przekazywaną bezpośrednio w obrębie tkanek.",
        },
        {
          question: "Jakich efektów może dotyczyć zabieg?",
          answer:
            "Może wspierać poprawę jędrności, napięcia i elastyczności skóry, jej struktury i gęstości oraz zmniejszenie widoczności drobnych zmarszczek i blizn.",
        },
        {
          question: "Jak może wyglądać skóra bezpośrednio po zabiegu?",
          answer:
            "Może być zaczerwieniona, lekko obrzęknięta i bardziej wrażliwa. Może pojawić się również uczucie ciepła, pieczenia lub napięcia.",
        },
      ],
    },
    {
      slug: "laserowe-usuwanie-brwi",
      title: "Laserowe usuwanie makijażu permanentnego brwi",
      shortDescription:
        "Stopniowe rozjaśnienie lub usunięcie nieudanego, przebarwionego albo nieaktualnego makijażu permanentnego brwi laserem pikosekundowym w Szczecinie.",
      duration: "15–30 minut",
      price: "od 200 zł",
      recoveryTime: "7–14 dni",
      sessionCount: "kilka",
      imageAlt: "Laserowe usuwanie makijażu permanentnego brwi.",
      heroImagePosition: "center 10%",
      seoTitle: "Laserowe usuwanie makijażu permanentnego brwi – Szczecin",
      forWho: {
        heading: "Dla kogo jest zabieg?",
        paragraphs: [
          "Laserowe usuwanie makijażu permanentnego brwi to zabieg przeznaczony dla osób, które chcą pozbyć się nieudanego, nieestetycznego lub nieaktualnego makijażu permanentnego. Sprawdzi się również u osób, których pigment z czasem zmienił odcień, stał się zbyt intensywny lub przybrał niepożądany kolor. To także sposób na przygotowanie brwi do nowego makijażu permanentnego.",
        ],
      },
      description: {
        heading: "Na czym polega zabieg?",
        paragraphs: [
          "Laserowe usuwanie makijażu permanentnego polega na wykorzystaniu krótkich impulsów światła laserowego o bardzo wysokiej mocy szczytowej. Energia lasera oddziałuje na cząsteczki pigmentu znajdujące się w skórze, powodując ich rozdrobnienie na mniejsze fragmenty.",
          "Wykorzystanie technologii pikosekundowej pozwala na precyzyjne oddziaływanie na barwnik przy ograniczaniu niepożądanego wpływu energii na otaczające tkanki.",
          "Po rozdrobnieniu pigmentu jego drobne cząsteczki są stopniowo usuwane przez naturalne mechanizmy organizmu. Z tego względu efekt rozjaśnienia nie jest widoczny wyłącznie bezpośrednio po zabiegu – proces ten trwa również w kolejnych tygodniach.",
          "Zwykle potrzeba kilku zabiegów. Ich liczba zależy między innymi od rodzaju, koloru, głębokości i ilości pigmentu, a także indywidualnych predyspozycji skóry. Niektóre pigmenty mogą wymagać szczególnego postępowania, dlatego przed rozpoczęciem terapii konieczna jest ocena ich charakterystyki.",
        ],
      },
      preparation: {
        heading: "Przygotowanie",
        items: [
          "Na minimum 2–4 tygodnie przed zabiegiem należy unikać intensywnego opalania oraz korzystania z solarium.",
          "Skóra w miejscu zabiegowym powinna być zdrowa, bez ran, podrażnień i aktywnych stanów zapalnych.",
          "Przed zabiegiem należy poinformować o wszystkich przyjmowanych lekach, suplementach oraz stosowanych preparatach mogących zwiększać wrażliwość skóry na światło.",
          "Należy poinformować o wcześniejszych zabiegach laserowych oraz kosmetologicznych wykonywanych w obrębie brwi.",
          "Warto poinformować o rodzaju i pochodzeniu pigmentu, jeżeli takie informacje są dostępne.",
          "W dniu zabiegu okolica brwi powinna być czysta, bez makijażu i kosmetyków.",
          "Przed rozpoczęciem terapii przeprowadzana jest konsultacja i ocena pigmentu oraz stanu skóry.",
        ],
      },
      contraindications: {
        heading: "Przeciwwskazania",
        groups: [
          {
            heading: "Zdrowie",
            items: [
              "Ciąża i okres karmienia piersią.",
              "Niektóre choroby autoimmunologiczne.",
              "Niewyrównana cukrzyca.",
              "Choroby nowotworowe – wymagają indywidualnej kwalifikacji.",
              "Epilepsja, szczególnie jeżeli występuje nadwrażliwość na bodźce świetlne.",
            ],
          },
          {
            heading: "Leki i zabiegi",
            items: [
              "Przyjmowanie leków i stosowanie preparatów o działaniu fotouczulającym.",
              "Świeżo wykonane zabiegi kosmetologiczne lub medycyny estetycznej w obrębie brwi.",
            ],
          },
          {
            heading: "Skóra",
            items: [
              "Aktywne infekcje i stany zapalne skóry w miejscu zabiegowym.",
              "Choroby skóry w aktywnej fazie.",
              "Świeża opalenizna lub niedawne korzystanie z solarium.",
              "Aktywna opryszczka w obrębie miejsca zabiegowego.",
              "Skłonność do powstawania bliznowców.",
              "Zaburzenia gojenia skóry.",
              "Wszelkie zmiany skórne wymagające wcześniejszej diagnostyki.",
            ],
          },
          {
            heading: "Pozostałe",
            items: ["Wiek poniżej 18. roku życia."],
          },
        ],
      },
      recovery: {
        heading: "Reakcje pozabiegowe",
        paragraphs: [
          "Bezpośrednio po zabiegu w okolicy brwi może pojawić się zaczerwienienie, niewielki obrzęk oraz uczucie ciepła lub pieczenia. W zależności od reakcji skóry może wystąpić również przejściowe zbielenie obszaru poddanego działaniu lasera.",
          "W kolejnych dniach może pojawić się delikatne złuszczanie naskórka, niewielkie strupki lub przejściowa zmiana zabarwienia skóry. Są to możliwe reakcje związane z procesem regeneracji.",
          "Rozjaśnianie pigmentu zachodzi stopniowo, również po zakończeniu samej sesji. Z tego względu kolejne zabiegi wykonuje się po odpowiednim czasie, pozwalającym skórze na regenerację i organizmowi na usuwanie rozdrobnionego barwnika.",
          "Czas regeneracji jest indywidualny i zależy od reakcji skóry, parametrów zabiegu oraz charakterystyki pigmentu.",
          "W przypadku nasilającego się bólu, objawów infekcji, zaburzeń widzenia lub innych niepokojących objawów należy skontaktować się z lekarzem.",
        ],
        symptomsHeading: "Najczęstsze objawy",
        symptoms: [
          "Zaczerwienienie skóry.",
          "Delikatny obrzęk.",
          "Uczucie ciepła lub pieczenia.",
          "Przejściowe zbielenie skóry bezpośrednio po impulsie lasera.",
          "Zwiększona wrażliwość okolicy zabiegowej.",
          "Delikatne złuszczanie naskórka.",
          "Niewielkie strupki.",
          "Przejściowe zmiany pigmentacyjne.",
          "Przejściowe przyciemnienie niektórych pigmentów.",
          "Rzadziej pęcherzyki, nadżerki lub zaburzenia pigmentacji skóry.",
        ],
      },
      aftercare: {
        heading: "Zalecenia pozabiegowe",
        stages: {
          untilHealed: [
            "Przez pierwsze dni nie dotykaj i nie pocieraj okolicy zabiegowej.",
            "Przez kilka dni unikaj sauny, basenu, gorących kąpieli i intensywnego wysiłku fizycznego.",
            "Nie zdrapuj ani nie odrywaj strupków.",
            "Utrzymuj okolicę zabiegową w czystości i stosuj się do zaleceń pielęgnacyjnych.",
            "Nie stosuj peelingów ani kosmetyków o silnym działaniu złuszczającym w okolicy brwi.",
            "Nie nakładaj makijażu na obszar zabiegowy.",
            "Unikaj promieniowania UV.",
          ],
          afterHealing: [
            "Regularnie stosuj ochronę przeciwsłoneczną SPF 50.",
            "Kolejny zabieg laserowy jest możliwy dopiero po zalecanym czasie regeneracji.",
          ],
        },
        contactQuestion: "Pojawiły się niepokojące objawy?",
      },

      faqs: [
        {
          question:
            "Czy laser pikosekundowy usuwa makijaż permanentny całkowicie?",
          answer:
            "Efekty zależą od rodzaju, koloru, głębokości i ilości pigmentu. W wielu przypadkach możliwe jest znaczne rozjaśnienie lub usunięcie pigmentacji, jednak nie można zagwarantować całkowitego usunięcia w każdym przypadku.",
        },
        {
          question: "Ile zabiegów potrzeba, aby usunąć makijaż permanentny?",
          answer:
            "Liczba sesji jest ustalana indywidualnie. Zależy między innymi od zastosowanego pigmentu, jego głębokości oraz reakcji organizmu. Czasami wystarczy kilka zabiegów, w innych przypadkach potrzebna jest dłuższa terapia.",
        },
        {
          question: "Czy zabieg jest bolesny?",
          answer:
            "Odczucia podczas zabiegu są indywidualne. Najczęściej opisywane są jako krótkotrwałe uczucie szczypania lub ukłucia. Intensywność odczuć zależy od indywidualnej wrażliwości oraz parametrów zabiegu.",
        },
        {
          question: "Czy laser pikosekundowy uszkadza naturalne włoski brwi?",
          answer:
            "Energia lasera jest kierowana na pigment, jednak nie można zagwarantować całkowitego braku wpływu zabiegu na włoski i otaczającą skórę. Dlatego tak ważna jest prawidłowa kwalifikacja, dobór parametrów i odpowiednie zabezpieczenie okolicy oczu.",
        },
        {
          question: "Kiedy można wykonać nowy makijaż permanentny?",
          answer:
            "Nową pigmentację można wykonać dopiero po pełnym zagojeniu skóry i zakończeniu odpowiedniego etapu terapii laserowej. Termin ustalany jest indywidualnie podczas konsultacji.",
        },
        {
          question: "Czy każdy kolor pigmentu można usunąć laserem?",
          answer:
            "Nie każdy pigment reaguje na laser w taki sam sposób. Niektóre kolory mogą być trudniejsze do usunięcia, a pigmenty zawierające określone związki, np. tlenki żelaza lub dwutlenek tytanu, mogą nawet ulec przejściowemu lub trwałemu ściemnieniu. Dlatego przed rozpoczęciem terapii konieczna jest ocena pigmentu, a w uzasadnionych przypadkach wykonanie próby laserowej.",
        },
      ],
    },
  ].sort((first, second) => {
    if (first.slug === second.slug) {
      return 0;
    }

    if (first.slug === "modelowanie-ust") {
      return -1;
    }

    if (second.slug === "modelowanie-ust") {
      return 1;
    }

    return 0;
  }),
);

export const treatmentPageContent = {
  before: {
    eyebrow: "Przed zabiegiem",
    title: "Jak się przygotować i kiedy zabieg nie jest dla Ciebie",
    contactQuestion: "Nie wiesz, czy coś Cię dotyczy?",
  },
  after: {
    eyebrow: "Po zabiegu",
    title: "Gojenie i pielęgnacja",
  },
};

export type TreatmentFact = {
  label: string;
  value: string;
};

const factLabels = {
  price: "cena",
  duration: "czas trwania",
  recoveryTime: "gojenia",
  finalEffectTime: "do efektu końcowego",
};

// "1–3" agrees with its upper bound: "1–3 zabiegi", "3–6 zabiegów".
// Words such as "kilka" are not a number and end up with "zabiegów".
const getSessionLabel = (sessionCount: string) => {
  const count = Number(sessionCount.split("–").at(-1));

  if (count === 1) {
    return "zabieg";
  }

  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  const isFew =
    lastDigit >= 2 &&
    lastDigit <= 4 &&
    (lastTwoDigits < 12 || lastTwoDigits > 14);

  return isFew ? "zabiegi" : "zabiegów";
};

export const getTreatmentFacts = ({
  price,
  duration,
  recoveryTime,
  sessionCount,
  finalEffectTime,
}: Treatment) => ({
  price: { label: factLabels.price, value: price },
  duration: { label: factLabels.duration, value: duration },
  recoveryTime: { label: factLabels.recoveryTime, value: recoveryTime },
  finalEffectTime: finalEffectTime
    ? { label: factLabels.finalEffectTime, value: finalEffectTime }
    : undefined,
  sessionCount: sessionCount
    ? { label: getSessionLabel(sessionCount), value: sessionCount }
    : undefined,
});

export function getTreatment(slug: string) {
  return treatments.find((treatment) => treatment.slug === slug);
}

// Promoted first on /zabiegi, in this order.
export const featuredTreatmentSlugs = [
  "modelowanie-ust",
  "wolumetria-twarzy",
  "makijaz-permanentny-brwi",
];

export function getTreatmentImage(slug: string) {
  return treatmentImages[slug] ?? "/images/heroes/fallback.jpg";
}
