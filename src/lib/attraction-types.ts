const types = {
  square: ['marktplatz', 'kornmarkt', 'karlsplatz', 'neuenheimer-marktplatz'],
  church: ['heiliggeistkirche', 'jesuitenkirche', 'peterskirche', 'providenzkirche', 'christuskirche-weststadt', 'bonifatiuskirche-weststadt'],
  monument: ['brueckentor', 'brueckenaffe', 'karlstor', 'thingstaette', 'heidenloch'],
  museum: ['universitaet', 'studentenkarzer', 'friedrich-ebert-haus', 'kurpfaelzisches-museum', 'voelkerkundemuseum', 'textilsammlung-max-berk'],
  castle: ['schloss', 'tiefburg', 'schloss-schwetzingen', 'burgfeste-dilsberg'],
  outdoors: ['philosophenweg', 'neckarwiese', 'wolfsbrunnen', 'zollhofgarten'],
  viewpoint: ['koenigstuhl', 'heiligenbergturm', 'bismarckturm'],
  quarter: ['altstadt', 'neckargemuend-altstadt'],
  monastery: ['michaelskloster', 'stift-neuburg'],
  building: ['haus-zum-ritter', 'universitaetsbibliothek', 'tankturm'],
  science: ['landessternwarte', 'haus-der-astronomie'],
  cemetery: ['bergfriedhof'],
  familyPark: ['maerchenparadies'],
} as const;

type AttractionType = keyof typeof types;

export const attractionTypes = new Map<string, AttractionType>(
  (Object.keys(types) as AttractionType[]).flatMap(type => types[type].map(slug => [slug, type] as const)),
);
