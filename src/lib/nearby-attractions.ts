import type { GuideLocale, GuideSlug } from './attraction-guides';
import oldTown from './nearby-attractions-oldtown.json';
import north from './nearby-attractions-north.json';
import outer from './nearby-attractions-outer.json';

export const nearbyAreas = ['oldtown', 'north', 'outer', 'daytrip'] as const;
type Area = (typeof nearbyAreas)[number];

const isArea = (area: string): area is Area => nearbyAreas.some(candidate => candidate === area);

type NearbyCopy = {
  name: string;
  subtitle: string;
  intro: string;
  operator: string;
  history: string;
  features: string[];
  plan: string;
  photo: string;
  transport: string;
  access: string;
  hours: string;
  tickets: string;
  cultural: string;
  observe: string;
  route: string[];
  faq: string[][];
};

type NearbyAttraction = {
  slug: string;
  area: Area;
  mapQuery: string;
  source: string;
  address: string;
  duration: string;
  photo: string;
} & Record<GuideLocale, NearbyCopy>;

const entries: (Omit<NearbyAttraction, 'area'> & { area: string })[] = [...oldTown, ...north, ...outer];

export const nearbyAttractions = entries.map(
  (entry): NearbyAttraction => {
    const { area } = entry;
    if (!isArea(area)) {
      throw new Error(`Invalid area for ${entry.slug}`);
    }
    return { ...entry, area };
  },
);

export const nearbyBySlug = new Map(nearbyAttractions.map(entry => [entry.slug, entry]));

export const areaOfExistingGuide: Record<GuideSlug, Area> = {
  altstadt: 'oldtown',
  brueckenaffe: 'oldtown',
  brueckentor: 'oldtown',
  heiliggeistkirche: 'oldtown',
  jesuitenkirche: 'oldtown',
  studentenkarzer: 'oldtown',
  universitaet: 'oldtown',
  philosophenweg: 'north',
  schloss: 'oldtown',
  koenigstuhl: 'outer',
};
