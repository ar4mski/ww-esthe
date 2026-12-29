import { siteConfig } from "./site-config";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

const { company, address, email, phone, legal } = siteConfig;

export const legalLastUpdated = "29 grudnia 2026";

export const privacyPolicySections = [
  {
    heading: "Administrator danych",
    paragraphs: [
      `Administratorem Twoich danych osobowych jest ${company.legalName}, ${company.registeredAddress[0]}, ${company.registeredAddress[1]}, NIP: ${company.nip}, REGON: ${company.regon}.`,
      `Kontakt w sprawach dotyczących danych osobowych: ${email.display} lub ${phone.display}.`,
    ],
  },
  {
    heading: "Jakie dane zbieram",
    list: [
      "Dane kontaktowe i dane wizyty: imię, nazwisko, numer telefonu, adres e-mail, termin i rodzaj zabiegu. Otrzymuję je od Ciebie albo z Booksy, jeśli tam rezerwujesz.",
      "Treść wiadomości, które wysyłasz do mnie e-mailem, na Instagramie, Facebooku, Messengerze lub WhatsAppie.",
      "Dane o zdrowiu z karty zabiegowej, opisane niżej.",
      "Zdjęcia efektów zabiegu, jeśli się na nie zgodzisz.",
      "Dane o korzystaniu ze strony, opisane w części o plikach cookie.",
    ],
  },
  {
    heading: "Cel i podstawa przetwarzania",
    list: [
      "Umówienie i wykonanie zabiegu oraz kontakt w tej sprawie (art. 6 ust. 1 lit. b RODO).",
      "Odpowiedź na wiadomości, które nie dotyczą rezerwacji (mój prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO).",
      "Ocena, czy zabieg jest dla Ciebie bezpieczny, na podstawie danych o zdrowiu (Twoja wyraźna zgoda, art. 9 ust. 2 lit. a RODO).",
      "Rozpatrywanie reklamacji (art. 6 ust. 1 lit. c RODO) oraz ustalenie, dochodzenie i obrona roszczeń (art. 6 ust. 1 lit. f, a przy danych o zdrowiu art. 9 ust. 2 lit. f RODO).",
      "Wypełnienie obowiązków księgowych i podatkowych (art. 6 ust. 1 lit. c RODO).",
      "Publikacja zdjęć efektów (Twoja zgoda, art. 6 ust. 1 lit. a RODO, a jeśli zdjęcie ujawnia dane o zdrowiu, także art. 9 ust. 2 lit. a RODO).",
    ],
  },
  {
    heading: "Dane o zdrowiu",
    paragraphs: [
      "Przed zabiegiem pytam o stan zdrowia, przyjmowane leki, alergie i ciążę. Zgodę na przetwarzanie tych danych wyrażasz w karcie zabiegowej. Jest dobrowolna i możesz ją wycofać w każdej chwili, ale bez niej nie wykonam zabiegu, bo nie ocenię, czy jest dla Ciebie bezpieczny.",
      "Jeśli nie masz ukończonych 18 lat, zgodę wyraża Twój rodzic lub opiekun prawny. Przetwarzam wtedy także jego imię, nazwisko i dane kontaktowe.",
      "Nie wysyłaj informacji o zdrowiu przez komunikatory, jeśli nie musisz. Możemy porozmawiać o nich w gabinecie.",
    ],
  },
  {
    heading: "Zdjęcia efektów",
    paragraphs: [
      "Zdjęcia efektów publikuję na stronie i w mediach społecznościowych tylko za Twoją osobną zgodą. Nie wpływa ona na wykonanie zabiegu i możesz ją wycofać w każdej chwili.",
    ],
  },
  {
    heading: "Okres przechowywania danych",
    list: [
      "Wiadomości, po których nie doszło do rezerwacji: do 12 miesięcy od ostatniej wiadomości.",
      "Dane wizyty i karta zabiegowa: 6 lat od ostatniej wizyty, a jeśli trwa spór, do jego zakończenia. Po wycofaniu zgody dane o zdrowiu przechowuję tylko w zakresie potrzebnym do obrony przed roszczeniami.",
      "Dokumenty księgowe: 5 lat od końca roku, w którym upłynął termin płatności podatku.",
      "Zdjęcia publikowane za zgodą: do jej wycofania.",
      "Dane w Google Analytics: 14 miesięcy.",
    ],
  },
  {
    heading: "Odbiorcy danych",
    paragraphs: [
      "Dane mogą otrzymywać podmioty, które wspierają mnie w prowadzeniu gabinetu: dostawcy hostingu strony i poczty e-mail oraz podmioty obsługujące moją księgowość. Pocztę obsługują Google oraz ImprovMX, który przetwarza dane we Francji i w Stanach Zjednoczonych na podstawie standardowych klauzul umownych.",
      "Jeśli rezerwujesz wizytę przez Booksy, Twoje dane przetwarza także Booksy International sp. z o.o. z siedzibą w Warszawie. Odpowiada ona za dane Twojego konta w aplikacji, a ja za dane potrzebne do umówienia i wykonania zabiegu.",
      "Jeśli piszesz do mnie na Instagramie, Facebooku, Messengerze lub WhatsAppie, Twoje dane przetwarza również Meta, która może przekazywać je poza Europejski Obszar Gospodarczy na zasadach opisanych w politykach prywatności tych platform.",
      "Jeśli wyrazisz zgodę na pliki cookie analityczne, dane o korzystaniu ze strony otrzymuje także Google Ireland Limited jako dostawca usługi Google Analytics. Dane te mogą być przekazywane do Google LLC w Stanach Zjednoczonych na podstawie decyzji Komisji Europejskiej w sprawie ram ochrony danych UE–USA (EU-US Data Privacy Framework).",
      "Jeśli wyrazisz zgodę na treści z Google, zdjęcia profilowe autorów opinii z Map Google wczytują się bezpośrednio z serwerów Google Ireland Limited (a dane mogą trafiać do Google LLC), o czym piszę niżej.",
      "Na stronie Kontakt dane o Twojej wizycie (adres IP, dane o przeglądarce) otrzymuje Google Ireland Limited, ponieważ wczytuje się tam mapa Google Maps, o czym piszę niżej.",
    ],
  },
  {
    heading: "Pliki cookie i analityka",
    paragraphs: [
      "Strona zapisuje w Twojej przeglądarce informację o wyborze dokonanym w banerze zgody. Jest to niezbędne do działania strony i nie wymaga zgody.",
      "Za Twoją zgodą (art. 6 ust. 1 lit. a RODO) korzystam z Google Analytics 4, aby sprawdzać, ile osób odwiedza stronę, z jakich źródeł trafia na nią ruch, które podstrony są czytane oraz jak często klikane są przyciski kontaktu i umawiania wizyty. Google Analytics zapisuje pliki cookie _ga i _ga_*, ważne do 2 lat. Nie przekazuję do Google imienia, adresu e-mail, numeru telefonu ani innych danych pozwalających bezpośrednio Cię zidentyfikować. Dane statystyczne przechowuję w Google Analytics przez 14 miesięcy.",
      "Na stronie Kontakt pokazuję osadzoną mapę Google Maps z lokalizacją gabinetu. Mapa wczytuje się razem ze stroną, bez osobnej zgody, bo pokazuje, jak do mnie dojechać (mój prawnie uzasadniony interes, art. 6 ust. 1 lit. f RODO). Przy jej wczytaniu Google Ireland Limited otrzymuje Twój adres IP oraz dane o przeglądarce i może zapisać w niej własne pliki cookie, na zasadach opisanych w Polityce prywatności Google (https://policies.google.com/privacy). Dane te mogą być przekazywane do Google LLC w Stanach Zjednoczonych na podstawie EU-US Data Privacy Framework. Jeśli nie chcesz, aby Google otrzymał te dane, nie otwieraj strony Kontakt: adres, telefon i e-mail znajdziesz też w stopce każdej strony.",
      "Na stronie głównej pokazuję opinie z mojego profilu w Mapach Google. Pobieram je z serwera strony przez interfejs Google Places API, gdy przewiniesz stronę w pobliże sekcji opinii, i nie przechowuję ich. Zdjęcia profilowe autorów opinii wczytują się bezpośrednio z serwerów Google tylko wtedy, gdy wyrazisz na to zgodę w ustawieniach plików cookie (kategoria „Treści z Google”). Google Ireland Limited otrzymuje wtedy Twój adres IP i dane o przeglądarce, na zasadach opisanych w Polityce prywatności Google (https://policies.google.com/privacy). Dane te mogą być przekazywane do Google LLC w Stanach Zjednoczonych na podstawie EU-US Data Privacy Framework. Zgodę możesz wycofać w każdej chwili w ustawieniach plików cookie.",
      "Bez Twojej zgody Google Analytics nie jest wczytywany, podobnie jak zdjęcia profilowe autorów opinii z serwerów Google. Zgodę możesz w każdej chwili zmienić lub wycofać, klikając „Ustawienia cookies” w stopce strony. Po wycofaniu zgody usuwam pliki cookie Google Analytics z Twojej przeglądarki, a zdjęcia profilowe autorów opinii przestają się wczytywać z serwerów Google. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania przed jej wycofaniem.",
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
      `Regulamin określa zasady umawiania i wykonywania zabiegów w gabinecie pod adresem ${address.lines.join(", ")}.`,
      `Usługi świadczy ${company.legalName}, ${company.registeredAddress.join(", ")}, NIP: ${company.nip}, REGON: ${company.regon}. Skontaktujesz się ze mną pod adresem ${email.display} lub numerem ${phone.display}.`,
    ],
  },
  {
    heading: "Rezerwacja wizyty",
    paragraphs: [
      "Wizytę umówisz w wiadomości na Instagramie, telefonicznie lub przez Booksy. Każdą rezerwację potwierdzam osobiście.",
      "Niezależnie od sposobu rezerwacji umowę o wykonanie zabiegu zawierasz ze mną. Z samej aplikacji Booksy korzystasz na zasadach jej regulaminu.",
    ],
  },
  {
    heading: "Ceny i płatność",
    paragraphs: [
      "Aktualne ceny znajdziesz w cenniku na stronie. Jeśli cena zaczyna się od „od”, dokładną kwotę podam przed zabiegiem i zacznę dopiero, gdy ją zaakceptujesz.",
      "Zapłacisz w gabinecie gotówką lub przez BLIK. Przy rezerwacji nie pobieram zadatku.",
    ],
  },
  {
    heading: "Odwołanie i zmiana terminu",
    paragraphs: [
      "Wizytę możesz odwołać lub przełożyć najpóźniej 24 godziny przed jej rozpoczęciem. Jeśli odwołasz ją później albo nie przyjdziesz, mogę odmówić kolejnej rezerwacji.",
      "Jeśli to ja muszę odwołać wizytę, dam Ci znać jak najszybciej i zaproponuję nowy termin.",
    ],
  },
  {
    heading: "Osoby niepełnoletnie",
    paragraphs: [
      "Jeśli nie masz ukończonych 18 lat, wykonam zabieg tylko za zgodą rodzica lub opiekuna prawnego. Może on przyjść z Tobą albo przekazać zgodę na piśmie.",
      "Części zabiegów nie wykonuję osobom niepełnoletnim nawet za zgodą rodzica. Informację o tym znajdziesz w przeciwwskazaniach na stronie zabiegu.",
    ],
  },
  {
    heading: "Zdrowie i bezpieczeństwo",
    paragraphs: [
      "Przed zabiegiem powiedz mi o chorobach, przyjmowanych lekach, alergiach, ciąży i innych przeciwwskazaniach. Mogę odmówić zabiegu lub go przełożyć, jeśli byłby dla Ciebie niebezpieczny.",
      "Każdy zabieg poprzedzam rozmową, a po nim dostajesz zalecenia pielęgnacyjne. Ich przestrzeganie wpływa na gojenie, efekt i jego trwałość.",
    ],
  },
  {
    heading: "Bony podarunkowe",
    paragraphs: [
      "Bon podarunkowy możesz wykorzystać do dnia, który jest na nim wpisany. Wizytę z bonem umawiasz tak samo jak każdą inną.",
    ],
  },
  {
    heading: "Reklamacje",
    paragraphs: [
      `Reklamację zgłosisz e-mailem (${email.display}), telefonicznie (${phone.display}) lub w gabinecie. Napisz lub powiedz, czego dotyczy i czego oczekujesz.`,
      "Zgłoś się jak najszybciej, bo łatwiej będzie mi ocenić sytuację, ale nie jest to warunek przyjęcia reklamacji. Odpowiem na piśmie lub e-mailem w ciągu 14 dni od jej otrzymania.",
    ],
  },
  {
    heading: "Ochrona danych osobowych",
    paragraphs: [
      `Zasady przetwarzania danych osobowych opisuję w dokumencie dostępnym pod adresem ${legal.privacyPolicyPath}.`,
    ],
  },
  {
    heading: "Treści z Google Maps",
    paragraphs: [
      "Sekcja opinii i mapa na stronie Kontakt korzystają z usług Google Maps. Korzystając z nich, akceptujesz Dodatkowe warunki korzystania z usług Google Maps/Google Earth (https://maps.google.com/help/terms_maps/) oraz Politykę prywatności Google (https://policies.google.com/privacy). Opinie pochodzą od użytkowników Google i nie są przeze mnie weryfikowane.",
    ],
  },
  {
    heading: "Postanowienia końcowe",
    paragraphs: [
      `W sprawach nieuregulowanych w regulaminie stosuje się przepisy prawa polskiego. Regulamin obowiązuje od ${legalLastUpdated} r.`,
    ],
  },
] satisfies LegalSection[];
