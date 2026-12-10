export const galleryCategories = [
  { id: "all", label: "Wszystkie" },
  { id: "makijaz-permanentny-brwi", label: "Makijaż permanentny brwi" },
  { id: "modelowanie-ust", label: "Modelowanie ust" },
  { id: "makijaz-permanentny-ust", label: "Makijaż permanentny ust" },
  { id: "inne", label: "Inne" },
] as const;

export type GalleryFilter = (typeof galleryCategories)[number]["id"];
export type GalleryCategory = Exclude<GalleryFilter, "all">;

export const isGalleryFilter = (value: string): value is GalleryFilter =>
  galleryCategories.some((category) => category.id === value);

export const galleryItems = [
  {
    src: "/images/gallery/inne/social-10.jpg",
    category: "inne",
    alt: "Kosmetolog w brązowym uniformie w lustrze w swoim gabinecie",
  },
  {
    src: "/images/gallery/inne/social-09.jpg",
    category: "inne",
    alt: "Gabinet z dużym lustrem w czarnej ramie i wózkiem z akcesoriami",
  },
  {
    src: "/images/gallery/inne/social-07.jpg",
    category: "inne",
    alt: "Fotel kosmetyczny w jasnym gabinecie z lampą i lustrem",
  },
  {
    src: "/images/gallery/inne/social-11.jpg",
    category: "inne",
    alt: "Certyfikaty ukończenia szkoleń w białych ramkach na ścianie",
  },
  {
    src: "/images/gallery/inne/social-06.jpg",
    category: "inne",
    alt: "Narożnik gabinetu z oknem, roślinią i certyfikatami w białych ramkach",
  },
  {
    src: "/images/gallery/inne/social-08.jpg",
    category: "inne",
    alt: "Fotel kosmetyczny z kocem i lampą, w tle szafka z akcesoriami",
  },
  {
    src: "/images/gallery/inne/social-01.jpg",
    category: "inne",
    alt: "Blondynka w różowym żakiecie w profilu, w świetle słonecznym",
  },
  {
    src: "/images/gallery/inne/social-02.jpg",
    category: "inne",
    alt: "Blondynka w czarnym żakiecie z przymkniętymi oczami w ciepłym świetle",
  },
  {
    src: "/images/gallery/inne/social-03.jpg",
    category: "inne",
    alt: "Portret brunetki w ciemnej bluzce na szarym tle",
  },
  {
    src: "/images/gallery/inne/social-04.jpg",
    category: "inne",
    alt: "Papierowe torby z logo Wiktoria Warylak Esthe",
  },
  {
    src: "/images/gallery/inne/social-05.jpg",
    category: "inne",
    alt: "Portret brunetki w beżowym żakiecie z naturalnym makijażem",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/01.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Brwi z makijażem permanentnym w ciepłym brązie, portret z uśmiechem",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/03.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Brwi po makijażu permanentnym w trakcie zabiegu",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/04.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Jasne brwi z delikatnym makijażem permanentnym, zamknięte oczy",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/05.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Gęste ciemne brwi po makijażu permanentnym, zamknięte oczy",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/08.jpg",
    // category: "makijaz-permanentny-brwi", .,,/../.
    alt: "Brwi po makijażu permanentnym w chłodnym brązie, zbliżenie na oko",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/09.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Ciemne brwi po makijażu permanentnym, brunetka z zamkniętymi oczami",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/10.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Ciepłe, rudobrązowe brwi po makijażu permanentnym, zbliżenie na twarz",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/11.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Ciemne brwi po makijażu permanentnym, blondynka z zamkniętymi oczami",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/12.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Brwi po makijażu permanentnym u kobiety z kręconymi blond włosami",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/13.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Brązowe brwi po makijażu permanentnym, zbliżenie na oczy",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/14.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Wyraziste brwi po makijażu permanentnym, zbliżenie z oczami o jasnych tęczówkach",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/15.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Brwi tuż po zabiegu makijażu permanentnego, zbliżenie w czarnych rękawiczkach",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/16.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Brwi po makijażu permanentnym, widok z góry na twarz klientki w gabinecie",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/17.jpg",
    category: "makijaz-permanentny-brwi",
    alt: "Jasnobrązowe brwi po makijażu permanentnym, portret blondynki",
    description: "Makijaż permanentny brwi",
  },
  {
    src: "/images/gallery/modelowanie-ust/01.jpg",
    category: "modelowanie-ust",
    alt: "Naturalnie wymodelowane usta, zbliżenie z profilu",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/02.jpg",
    category: "modelowanie-ust",
    alt: "Usta po modelowaniu kwasem hialuronowym, zbliżenie na uśmiechniętą twarz",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/03.jpg",
    category: "modelowanie-ust",
    alt: "Usta w kolorze różowego bursztynu po modelowaniu, zbliżenie ze zdjęciem profilu",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/04.jpg",
    category: "modelowanie-ust",
    alt: "Pełne usta po modelowaniu, zbliżenie z kolczykiem w nosie",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/05.jpg",
    category: "modelowanie-ust",
    alt: "Portret młodej kobiety z lekko wymodelowanymi ustami",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/06.jpg",
    category: "modelowanie-ust",
    alt: "Usta po modelowaniu w odcieniu różu, zbliżenie z kolczykiem w nosie",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/07.jpg",
    category: "modelowanie-ust",
    alt: "Błyszczące, wymodelowane usta, zbliżenie na twarz z zamkniętymi oczami",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/08.jpg",
    category: "modelowanie-ust",
    alt: "Usta po zabiegu modelowania, widok z boku",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/09.jpg",
    category: "modelowanie-ust",
    alt: "Soczyste czerwone usta po modelowaniu, zbliżenie",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/10.jpg",
    category: "modelowanie-ust",
    alt: "Usta po modelowaniu kwasem hialuronowym, profil z logo gabinetu",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/11.jpg",
    category: "modelowanie-ust",
    alt: "Portret blondynki z delikatnie wymodelowanymi ustami",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/12.jpg",
    category: "modelowanie-ust",
    alt: "Profil kobiety z naturalnie wymodelowanymi ustami",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/13.jpg",
    category: "modelowanie-ust",
    alt: "Blondynka w czarnej bluzce z różowymi ustami po modelowaniu",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/14.jpg",
    category: "modelowanie-ust",
    alt: "Usta po modelowaniu u blondynki, zbliżenie na twarz",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/15.jpg",
    category: "modelowanie-ust",
    alt: "Różowe usta po modelowaniu, zbliżenie na twarz blondynki o niebieskich oczach",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/modelowanie-ust/16.jpg",
    category: "modelowanie-ust",
    alt: "Pełne usta po modelowaniu, zbliżenie z dołu",
    description: "Modelowanie ust kwasem hialuronowym",
  },
  {
    src: "/images/gallery/makijaz-permanentny-ust/02.jpg",
    category: "makijaz-permanentny-ust",
    alt: "Usta w odcieniu malinowej czerwieni po makijażu permanentnym, widok z dołu",
    description: "Makijaż permanentny ust",
  },
  {
    src: "/images/gallery/makijaz-permanentny-ust/03.jpg",
    category: "makijaz-permanentny-ust",
    alt: "Usta w ciepłym różu po makijażu permanentnym, portret brunetki",
    description: "Makijaż permanentny ust",
  },
  {
    src: "/images/gallery/makijaz-permanentny-ust/04.jpg",
    category: "makijaz-permanentny-ust",
    alt: "Różowe usta po makijażu permanentnym, zbliżenie z profilu",
    description: "Makijaż permanentny ust",
  },
  {
    src: "/images/gallery/makijaz-permanentny-ust/05.jpg",
    category: "makijaz-permanentny-ust",
    alt: "Usta w intensywnym kolorze malinowym po makijażu permanentnym",
    description: "Makijaż permanentny ust",
  },
  {
    src: "/images/gallery/makijaz-permanentny-ust/06.jpg",
    category: "makijaz-permanentny-ust",
    alt: "Zbliżenie na usta w odcieniu czerwonej wiśni po pigmentacji",
    description: "Makijaż permanentny ust",
  },
  {
    src: "/images/gallery/makijaz-permanentny-ust/07.jpg",
    category: "makijaz-permanentny-ust",
    alt: "Usta w delikatnym różu po makijażu permanentnym, zbliżenie z logo gabinetu",
    description: "Makijaż permanentny ust",
  },
];

export type GalleryItem = (typeof galleryItems)[number];

// Deterministic (not random) so server and client render the same order.
// "inne" always goes last, after the interleaved treatment categories.
export const interleavedGalleryItems = (() => {
  const mainItems = galleryItems.filter((item) => item.category !== "inne");
  const groups = [...new Set(mainItems.map((item) => item.category))].map(
    (category) => mainItems.filter((item) => item.category === category),
  );
  const longest = Math.max(...groups.map((group) => group.length));

  return [
    ...Array.from({ length: longest }, (_, round) =>
      groups.flatMap((group) => group[round] ?? []),
    ).flat(),
    ...galleryItems.filter((item) => item.category === "inne"),
  ];
})();

export const homeShowcaseItems = [
  {
    src: "/images/treatments/modelowanie-ust/showcase-01.jpg",
    alt: "Modelowanie ust",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/06.jpg",
    alt: "Brwi po makijażu permanentnym",
  },
  {
    src: "/images/gallery/makijaz-permanentny-ust/01.jpg",
    alt: "Usta po makijażu permanentnym",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/07.jpg",
    alt: "Efekt pudrowych brwi",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/09.jpg",
    alt: "Ciemne brwi po makijażu permanentnym, brunetka z zamkniętymi oczami",
  },
  {
    src: "/images/gallery/modelowanie-ust/02.jpg",
    alt: "Usta po modelowaniu kwasem hialuronowym, zbliżenie na uśmiechniętą twarz",
  },
  {
    src: "/images/gallery/makijaz-permanentny-ust/03.jpg",
    alt: "Usta w ciepłym różu po makijażu permanentnym, portret brunetki",
  },
  {
    src: "/images/gallery/makijaz-permanentny-brwi/10.jpg",
    alt: "Ciepłe, rudobrązowe brwi po makijażu permanentnym, zbliżenie na twarz",
  },
];
