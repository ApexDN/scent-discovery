export type Family = "fresh" | "floral" | "gourmand" | "woody" | "spicy";
export type Weather = "hot" | "mild" | "cold";
export type Occasion = "gym" | "office" | "date" | "night" | "formal";
export type Vibe = "classic" | "adventurous";

export type FragranceTraits = {
  sweet: number;
  fresh: number;
  woody: number;
  spicy: number;
  intensity: number;
  longevity: number;
};

export type Fragrance = {
  id: string;
  brand: string;
  name: string;
  family: Family;
  familyLabel: string;
  tagline: string;
  description: string;
  notes: {
    top: string;
    middle: string;
    base: string;
  };
  traits: FragranceTraits;
  weather: Weather[];
  occasions: Occasion[];
  vibe: Vibe[];
  samplePrice: number;
  fullBottlePrice: number;
  color: string;
  accent: string;
  liquid: string;
};

export type DiscoverySet = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  fragranceIds: string[];
  price: number;
  compareAt: number;
  badge: string;
  audience: string;
  howTo: string;
  color: string;
  accent: string;
};

export type CartItem = {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  quantity: number;
  kind: "set" | "custom";
  color?: string;
  accent?: string;
};
