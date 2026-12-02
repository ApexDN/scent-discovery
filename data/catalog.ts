import fragrancesJson from "@/data/fragrances.json";
import setsJson from "@/data/sets.json";
import type { DiscoverySet, Fragrance } from "@/lib/types";

export const fragrances = fragrancesJson as unknown as Fragrance[];
export const sets = setsJson as unknown as DiscoverySet[];

export function getFragrance(id: string): Fragrance | undefined {
  return fragrances.find((fragrance) => fragrance.id === id);
}

export function getSet(slug: string): DiscoverySet | undefined {
  return sets.find((set) => set.slug === slug);
}

export function getSetById(id: string): DiscoverySet | undefined {
  return sets.find((set) => set.id === id);
}

export function getSetFragrances(set: DiscoverySet): Fragrance[] {
  return set.fragranceIds
    .map((id) => getFragrance(id))
    .filter((fragrance): fragrance is Fragrance => Boolean(fragrance));
}

export function getSetsForFragrance(fragranceId: string): DiscoverySet[] {
  return sets.filter((set) => set.fragranceIds.includes(fragranceId));
}
