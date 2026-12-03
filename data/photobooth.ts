
export type MemberId =
  | "martin"
  | "james"
  | "juhoon"
  | "seonghyeon"
  | "keonho";

export type FrameId = "classic" | "editorial";

export type PhotoboothMember = {
  id: MemberId;
  name: string;
  number: string;
  image?: string;
};

// DATA MEMBER + FOTO
export const photoboothMembers: PhotoboothMember[] = [
  {
    id: "martin",
    name: "MARTIN",
    number: "01",
    image: "/image/hero/covermartin.png",
  },
  {
    id: "james",
    name: "JAMES",
    number: "02",
    image: "/image/hero/coverjames.png",
  },
  {
    id: "juhoon",
    name: "JUHOON",
    number: "03",
    image: "/image/hero/coverjuhoon.png",
  },
  {
    id: "seonghyeon",
    name: "SEONGHYEON",
    number: "04",
    image: "/image/hero/coversean.png",
  },
  {
    id: "keonho",
    name: "KEONHO",
    number: "05",
    image: "/image/hero/coverkeonho.png",
  },
];

// DATA FRAME PHOTOBOOTH
export const photoboothFrames = [
  {
    id: "classic" as const,
    letter: "A",
    name: "CLASSIC",
    description: "Clean lines. Timeless memories.",
  },
  {
    id: "editorial" as const,
    letter: "B",
    name: "EDITORIAL",
    description: "Bold contrast. Magazine energy.",
  },
];
