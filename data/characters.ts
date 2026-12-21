export type CharacterId = "krishna" | "drona" | "narada";
export type AccentToken = "teal" | "ember" | "saffron";

export interface Character {
  id: CharacterId;
  number: string;
  name: string;
  role: string;
  trait: string;
  symbol: string;
  vibe: string;
  tee: string;
  accent: AccentToken;
  image: string | null;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export const characters: Character[] = [
  {
    id: "krishna",
    number: "01",
    name: "Krishna",
    role: "The strategist",
    trait: "He wins before the war begins.",
    symbol: "Peacock feather",
    vibe: "Calm",
    tee: "Black tee",
    accent: "teal",
    image: "/images/krishna-preview.webp",
    imageAlt: "Krishna design preview on black: blue Krishna with headphones, maroon hoodie and peacock feathers",
    imageWidth: 889,
    imageHeight: 1150,
  },
  {
    id: "drona",
    number: "02",
    name: "Drona",
    role: "The guru",
    trait: "Respect is earned. Daily.",
    symbol: "Katana",
    vibe: "Discipline",
    tee: "Black tee",
    accent: "ember",
    image: "/images/drona-preview.webp",
    imageAlt: "Drona design preview on black: white-bearded guru in a hoodie holding a katana, deep red lettering behind him",
    imageWidth: 612,
    imageHeight: 1150,
  },
  {
    id: "narada",
    number: "03",
    name: "Narada",
    role: "The messenger",
    trait: "He knows every world’s secret.",
    symbol: "Veena",
    vibe: "Divine chaos",
    tee: "White tee",
    accent: "saffron",
    image: "/images/narada-preview.webp",
    imageAlt: "Narada final design: orange jacket, navy dhoti-style pants, veena on his back, golden mandala behind him",
    imageWidth: 800,
    imageHeight: 1600,
  },
];

export function isCharacterId(value: string | null): value is CharacterId {
  return value === "krishna" || value === "drona" || value === "narada";
}
