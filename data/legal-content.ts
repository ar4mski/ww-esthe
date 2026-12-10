import { siteConfig } from "./site-config";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

const { company, address, email, phone, legal } = siteConfig;

export const legalLastUpdated = "10 grudnia 2026";

export const privacyPolicySections = [
  {
    heading: "Administrator danych",
    paragraphs: [
      `Administratorem Twoich danych osobowych jest ${company.legalName}, ${company.registeredAddress[0]}, ${company.registeredAddress[1]}, NIP: ${company.nip}, REGON: ${company.regon}.`,
      `Kontakt w sprawach dotyczących danych osobowych: ${email.display} lub ${phone.display}.`,
    ],
  },
  {
    heading: "Jakie dane zbieramy",
    paragraphs: [
      "Przetwarzamy dane podane dobrowolnie podczas kontaktu lub umawiania wizyty, takie jak imię, numer telefonu i adres e-mail, a także informacje przekazane podczas wiadomości w mediach społecznościowych.",
    ],
  },
  {
    heading: "Cel i podstawa przetwarzania",
    list: [
      "Umówienie i realizacja wizyty oraz kontakt w tej sprawie (art. 6 ust. 1 lit. b RODO).",
      "Wypełnienie obowiązków księgowych i podatkowych (art. 6 ust. 1 lit. c RODO).",
      "Marketing własnych usług, wyłącznie za Twoją zgodą (art. 6 ust. 1 lit. a RODO).",
    ],
  },
  {
    heading: "Okres przechowywania danych",
    paragraphs: [
      "Dane przechowujemy przez czas niezbędny do realizacji wizyty oraz przez okres wymagany przepisami prawa podatkowego i księgowego, a dane przetwarzane na podstawie zgody — do jej wycofania.",
    ],
  },
  {
    heading: "Odbiorcy danych",
    paragraphs: [
      "Dane mogą być przekazywane podmiotom wspierającym nas w prowadzeniu działalności, w tym dostawcy hostingu strony oraz platformom Meta (Instagram, Facebook, Messenger, WhatsApp) w zakresie komunikacji prowadzonej za ich pośrednictwem.",
      "Jeśli wyrazisz zgodę na pliki cookie analityczne, dane o korzystaniu ze strony otrzymuje także Google Ireland Limited jako dostawca usługi Google Analytics. Dane te mogą być przekazywane do Google LLC w Stanach Zjednoczonych na podstawie decyzji Komisji Europejskiej w sprawie ram ochrony danych UE–USA (EU-US Data Privacy Framework).",
      "Jeśli wyrazisz zgodę na treści z Google, zdjęcia profilowe autorów opinii z Map Google wczytują się bezpośrednio z serwerów Google Ireland Limited (a dane mogą trafiać do Google LLC), o czym piszemy niżej.",
      "Na stronie Kontakt dane o Twojej wizycie (adres IP, dane o przeglądarce) otrzymuje Google Ireland Limited, ponieważ wczytuje się tam mapa Google Maps, o czym piszemy niżej.",
    ],
  },
  {
    heading: "Pliki cookie i analityka",
    paragraphs: [
      "Strona zapisuje w Twojej przeglądarce informację o wyborze dokonanym w banerze zgody. Jest to niezbędne do działania strony i nie wymaga zgody.",
      "Za Twoją zgodą (art. 6 ust. 1 lit. a RODO) korzystamy z Google Analytics 4, aby sprawdzać, ile osób odwiedza stronę, z jakich źródeł trafia na nią ruch, które podstrony są czytane oraz jak często klikane są przyciski kontaktu i umawiania wizyty. Google Analytics zapisuje pliki cookie _ga i _ga_*, ważne do 2 lat. Nie przekazujemy do Google imienia, adresu e-mail, numeru telefonu ani innych danych pozwalających bezpośrednio Cię zidentyfikować. Dane statystyczne przechowujemy w Google Analytics przez 14 miesięcy.",
      "Na stronie Kontakt pokazujemy osadzoną mapę Google Maps z lokalizacją gabinetu. Mapa wczytuje się razem ze stroną, bez osobnej zgody, bo pokazuje, jak do nas dojechać (nasz prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO). Przy jej wczytaniu Google Ireland Limited otrzymuje Twój adres IP oraz dane o przeglądarce i może zapisać w niej własne pliki cookie, na zasadach opisanych w Polityce prywatności Google (https://policies.google.com/privacy). Dane te mogą być przekazywane do Google LLC w Stanach Zjednoczonych na podstawie EU-US Data Privacy Framework. Jeśli nie chcesz, aby Google otrzymał te dane, nie otwieraj strony Kontakt: adres, telefon i e-mail znajdziesz też w stopce każdej strony.",
      "Na stronie głównej pokazujemy opinie z naszego profilu w Mapach Google. Pobieramy je z serwera naszej strony przez interfejs Google Places API, gdy przewiniesz stronę w pobliże sekcji opinii, i nie przechowujemy ich. Zdjęcia profilowe autorów opinii wczytują się bezpośrednio z serwerów Google tylko wtedy, gdy wyrazisz na to zgodę w ustawieniach plików cookie (kategoria „Treści z Google”). Google Ireland Limited otrzymuje wtedy Twój adres IP i dane o przeglądarce, na zasadach opisanych w Polityce prywatności Google (https://policies.google.com/privacy). Dane te mogą być przekazywane do Google LLC w Stanach Zjednoczonych na podstawie EU-US Data Privacy Framework. Zgodę możesz wycofać w każdej chwili w ustawieniach plików cookie.",
      "Bez Twojej zgody Google Analytics nie jest wczytywany, podobnie jak zdjęcia profilowe autorów opinii z serwerów Google. Zgodę możesz w każdej chwili zmienić lub wycofać, klikając „Ustawienia cookies” w stopce strony. Po wycofaniu zgody usuwamy pliki cookie Google Analytics z Twojej przeglądarki, a zdjęcia profilowe autorów opinii przestają się wczytywać z serwerów Google. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania przed jej wycofaniem.",
    ],
  },
  {
    heading: "Twoje prawa",
    list: [
      "Prawo dostępu do danych oraz otrzymania ich kopii.",
      "Prawo do sprostowania i usunięcia danych.",
      "Prawo do ograniczenia i wniesienia sprzeciwu wobec przetwarzania.",
      "Prawo do przenoszenia danych.",
      "Prawo do cofnięcia zgody w dowolnym momencie.",
      "Prawo do wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.",
    ],
  },
  {
    heading: "Dobrowolność podania danych",
    paragraphs: [
      "Podanie danych jest dobrowolne, ale niezbędne do umówienia i realizacji wizyty.",
    ],
  },
] satisfies LegalSection[];

export const termsSections = [
  {
    heading: "Postanowienia ogólne",
    paragraphs: [
      `Niniejszy regulamin określa zasady umawiania i realizacji zabiegów świadczonych przez ${company.legalName} w salonie pod adresem ${address.lines[0]}, ${address.lines[1]}.`,
    ],
  },
  {
    heading: "Rezerwacja wizyty",
    paragraphs: [
      "Wizytę można umówić online przez Booksy, telefonicznie lub za pośrednictwem mediów społecznościowych. Rezerwacja jest potwierdzana indywidualnie przez Salon.",
    ],
  },
  {
    heading: "Odwołanie i zmiana terminu",
    paragraphs: [
      "Termin wizyty można odwołać lub przełożyć najpóźniej 24 godziny przed jej rozpoczęciem. Brak odwołania w tym czasie lub nieobecność na wizycie może skutkować odmową dalszych rezerwacji lub koniecznością wpłaty zadatku przy kolejnym umawianiu terminu.",
    ],
  },
  {
    heading: "Przed zabiegiem",
    paragraphs: [
      "Klientka zobowiązana jest do poinformowania o stanie zdrowia, przyjmowanych lekach, alergiach, ciąży lub innych przeciwwskazaniach mogących mieć wpływ na przebieg i bezpieczeństwo zabiegu.",
    ],
  },
  {
    heading: "Przebieg zabiegu i zalecenia",
    paragraphs: [
      "Każdy zabieg poprzedzony jest rozmową i doborem odpowiedniego planu działania. Po zabiegu Klientka otrzymuje indywidualne zalecenia pielęgnacyjne, których przestrzeganie wpływa na jakość i trwałość efektów.",
    ],
  },
  {
    heading: "Płatności",
    paragraphs: [
      "Płatność za zabieg następuje w salonie, zgodnie z aktualnym cennikiem dostępnym na stronie. Akceptowane formy płatności ustalane są indywidualnie.",
    ],
  },
  {
    heading: "Reklamacje",
    paragraphs: [
      `Reklamacje dotyczące wykonanej usługi można zgłaszać pod adresem ${email.display} lub telefonicznie: ${phone.display}, w terminie 7 dni od dnia wykonania zabiegu.`,
    ],
  },
  {
    heading: "Ochrona danych osobowych",
    paragraphs: [
      `Zasady przetwarzania danych osobowych opisane są w dokumencie dostępnym pod adresem ${legal.privacyPolicyPath}.`,
    ],
  },
  {
    heading: "Treści z Google Maps",
    paragraphs: [
      "Sekcja opinii korzysta z usług Google Maps. Korzystając z niej, akceptujesz Dodatkowe warunki korzystania z usług Google Maps/Google Earth (https://maps.google.com/help/terms_maps/) oraz Politykę prywatności Google (https://policies.google.com/privacy). Opinie pochodzą od użytkowników Google i nie są weryfikowane przez Usługodawcę.",
    ],
  },
  {
    heading: "Postanowienia końcowe",
    paragraphs: [
      "W sprawach nieuregulowanych niniejszym regulaminem zastosowanie mają przepisy prawa polskiego. Regulamin obowiązuje od dnia jego publikacji na stronie internetowej.",
    ],
  },
] satisfies LegalSection[];
