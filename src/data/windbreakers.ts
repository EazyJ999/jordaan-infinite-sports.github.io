export const DOUBLE_WIND_PRICE = 1300;
export const WIND_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];

export type WindProduct = {
  slug: string;
  name: string;
  team: string;
  price: number;
  blurb: string;
  image: string;
  gallery: string[];
};

function shots(slug: string, count: number) {
  const files = Array.from({ length: count }, (_, index) => `/catalog/windbreakers/${slug}-${index}.jpg`);
  return { image: files[0] ?? "", gallery: files.slice(1) };
}

function item(
  slug: string,
  name: string,
  team: string,
  price: number,
  colour: string,
  kind: "Windbreaker" | "Double sided windbreaker",
  note: string,
  count: number,
): WindProduct {
  const photos = shots(slug, count);
  return {
    slug,
    name,
    team,
    price,
    blurb: `Team: ${team}. Colour: ${colour}. Year: Not listed. Type: ${kind}. ${note}`.slice(0, 400),
    image: photos.image,
    gallery: photos.gallery,
  };
}

/** One listing per jacket. Reversible pairs share a gallery. */
export const WIND_PRODUCTS: WindProduct[] = [
  item(
    "barcelona-double-sided-turquoise",
    "Barcelona double sided windbreaker, turquoise",
    "Barcelona",
    DOUBLE_WIND_PRICE,
    "Turquoise",
    "Double sided windbreaker",
    "Kappa. One side is the Barça print, the other side is plain turquoise.",
    10,
  ),
  item(
    "barcelona-double-sided-pink",
    "Barcelona double sided windbreaker, pink",
    "Barcelona",
    DOUBLE_WIND_PRICE,
    "Pink and aqua",
    "Double sided windbreaker",
    "Nike. Pink on one side, aqua on the other.",
    9,
  ),
  item(
    "barcelona-double-sided-blue",
    "Barcelona double sided windbreaker, blue",
    "Barcelona",
    DOUBLE_WIND_PRICE,
    "Blue and white",
    "Double sided windbreaker",
    "Nike. Royal blue on one side, white print on the other.",
    8,
  ),
  item(
    "everton-double-sided-sky",
    "Everton double sided windbreaker, sky blue",
    "Everton",
    DOUBLE_WIND_PRICE,
    "Sky blue and navy",
    "Double sided windbreaker",
    "Castore. Sky blue on one side, navy stadium print on the other.",
    10,
  ),
  item(
    "manchester-united-windbreaker-navy",
    "Manchester United windbreaker, navy",
    "Manchester United",
    1180,
    "Navy and white",
    "Windbreaker",
    "Kappa. Navy body, white sleeves.",
    6,
  ),
  item(
    "manchester-united-windbreaker-teal",
    "Manchester United windbreaker, teal",
    "Manchester United",
    1180,
    "Teal",
    "Windbreaker",
    "Kappa. Teal, blue and maroon panels.",
    7,
  ),
  item(
    "arsenal-windbreaker-red",
    "Arsenal windbreaker, red",
    "Arsenal",
    1180,
    "Red",
    "Windbreaker",
    "Nike. Red, with the O2 mark.",
    7,
  ),
  item(
    "barcelona-windbreaker-red",
    "Barcelona windbreaker, red",
    "Barcelona",
    1180,
    "Red and navy",
    "Windbreaker",
    "Nike. Red body, navy sleeves.",
    5,
  ),
  item(
    "chelsea-windbreaker-black",
    "Chelsea windbreaker, black",
    "Chelsea",
    1180,
    "Black",
    "Windbreaker",
    "Adidas. Black, with the Samsung mark.",
    5,
  ),
  item(
    "liverpool-windbreaker-green",
    "Liverpool windbreaker, green",
    "Liverpool",
    1180,
    "Green",
    "Windbreaker",
    "Adidas. Green and black, with the Carlsberg mark.",
    7,
  ),
];
