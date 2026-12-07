import {
  guides, guideDeepDive, guideHoursAndTickets, guidePhotos, guidePractical,
  type GuideLocale, type GuideSlug,
} from './attraction-guides';
import { legacyAttractionFaq } from './legacy-attraction-faq';
import { attractionVisitorInfo } from './attraction-visitor-info';
import { areaOfExistingGuide, nearbyAttractions, nearbyBySlug } from './nearby-attractions';

const existingSlugs = Object.keys(guides) as GuideSlug[];
const city = { de: 'Stadt Heidelberg', en: 'City of Heidelberg', zh: '海德堡市' };
const university = { de: 'Universität Heidelberg', en: 'Heidelberg University', zh: '海德堡大学' };

const operators: Record<GuideSlug, Record<GuideLocale, string>> = {
  altstadt: city,
  brueckenaffe: city,
  brueckentor: city,
  heiliggeistkirche: { de: 'Evangelische Altstadtgemeinde Heiliggeist-Providenz', en: 'Heiliggeist-Providenz Protestant Old Town Parish', zh: '圣灵—天意基督新教老城堂区' },
  jesuitenkirche: { de: 'Katholische Gemeinde Heilig Geist', en: 'Holy Spirit Catholic Parish', zh: '圣灵天主教堂区' },
  koenigstuhl: { de: 'Heidelberger Straßen- und Bergbahn (Bergbahn)', en: 'Heidelberger Straßen- und Bergbahn (funicular)', zh: '海德堡有轨电车与登山铁路公司（缆车）' },
  philosophenweg: city,
  schloss: { de: 'Staatliche Schlösser und Gärten Baden-Württemberg', en: 'State Palaces and Gardens of Baden-Württemberg', zh: '巴登-符腾堡州宫殿与园林管理机构' },
  studentenkarzer: university,
  universitaet: university,
};

export const attractionSlugs = [...existingSlugs, ...nearbyAttractions.map(entry => entry.slug)];

export function getAttraction(slug: string, locale: GuideLocale) {
  const nearby = nearbyBySlug.get(slug);
  if (nearby) {
    const copy = nearby[locale];
    return {
      guide: { ...copy, about: copy.operator },
      area: nearby.area,
      visitorInfo: undefined,
      existing: false,
      operator: undefined,
      map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(nearby.mapQuery)}`,
      source: nearby.source,
      additionalMap: undefined,
      photos: [{ src: `/attractions/hd-${slug}.jpg`, credit: nearby.photo }],
      address: nearby.address,
      duration: nearby.duration,
      access: copy.access,
      route: copy.route,
      hours: copy.hours,
      tickets: copy.tickets,
      cultural: copy.cultural,
      observe: copy.observe,
      arrival: [],
    };
  }

  if (!Object.hasOwn(guides, slug)) return undefined;
  const key = slug as GuideSlug;
  const practical = guidePractical[key];
  const [hours, tickets] = guideHoursAndTickets[key][locale];
  return {
    guide: { ...guides[key][locale], faq: [...guides[key][locale].faq, ...legacyAttractionFaq[key][locale]] },
    area: areaOfExistingGuide[key],
    visitorInfo: attractionVisitorInfo[key],
    existing: true,
    operator: operators[key][locale],
    map: key === 'universitaet'
      ? 'https://www.google.com/maps/search/?api=1&query=Alte%20Universit%C3%A4t%20Grabengasse%201%20Heidelberg'
      : guides[key].map,
    additionalMap: key === 'universitaet'
      ? { url: guides.studentenkarzer.map, name: guides.studentenkarzer[locale].name }
      : undefined,
    source: guides[key].source,
    photos: guidePhotos[key] ?? [],
    address: practical.address,
    duration: practical.duration,
    access: practical.access[locale],
    route: practical.routeStops[locale],
    hours,
    tickets,
    ...guideDeepDive[key][locale],
  };
}

export function attractionDirectory(locale: GuideLocale) {
  return attractionSlugs.map(slug => {
    const attraction = getAttraction(slug, locale)!;
    return { slug, name: attraction.guide.name, subtitle: attraction.guide.subtitle, area: attraction.area, existing: attraction.existing };
  });
}
