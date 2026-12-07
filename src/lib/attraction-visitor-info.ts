import type { GuideLocale, GuideSlug } from './attraction-guides';

export const attractionVisitorInfo: Partial<Record<GuideSlug, { source: string } & Record<GuideLocale, string>>> = {
  schloss: {
    source: 'https://www.schloss-heidelberg.de/en/visitor-information',
    de: 'Schlosshof, Altan und Fasskeller sind regulär 9–18 Uhr geöffnet, letzter Einlass 17:30 Uhr. Der Garten ist bei Tageslicht zugänglich. Für die Schlossinnenräume ist eine Führung nötig; an Feiertagen gelten Sonderzeiten.',
    en: 'The palace grounds, terrace and barrel cellar normally open 9 am–6 pm, with last entry at 5:30 pm. The garden is accessible during daylight. The palace interiors require a guided tour. Holiday hours differ.',
    zh: '城堡庭院、观景露台和大酒桶地窖通常 9:00–18:00 开放，17:30 停止入场。花园白天开放，参观宫殿内部需参加导览。节假日另有安排。',
  },
  heiliggeistkirche: {
    source: 'https://heiliggeist-heidelberg.de/besuch/besichtigung/',
    de: 'Die Kirche ist regulär Mo–Sa 11–17 Uhr und an Sonn- und Feiertagen 12:30–17 Uhr zu besichtigen. Während Gottesdiensten und Andachten ist keine Besichtigung möglich. Für den Turm gelten eigene Zeiten.',
    en: 'The church normally welcomes visitors 11 am–5 pm Monday to Saturday and 12:30–5 pm on Sundays and public holidays. Sightseeing pauses for services and prayers. The tower has separate hours.',
    zh: '教堂通常周一至周六 11:00–17:00、周日和节假日 12:30–17:00 开放参观。礼拜与祈祷期间暂停观光；钟楼另有开放时间。',
  },
  jesuitenkirche: {
    source: 'https://stadtkirche-heidelberg.de/heilig-geist/unsere-gemeinde/',
    de: 'Die katholische Gemeinde nennt täglich 9:30–18 Uhr als reguläre Öffnungszeit. Legen Sie die Besichtigung außerhalb der Gottesdienste.',
    en: 'The Catholic parish publishes regular opening hours of 9:30 am–6 pm daily. Plan sightseeing outside services.',
    zh: '天主教堂区公布的常规开放时间为每天 9:30–18:00。观光请避开礼拜时段。',
  },
  koenigstuhl: {
    source: 'https://www.bergbahn-heidelberg.de/en/Journey/',
    de: 'Die Talstation erreichen Sie über die Haltestelle Rathaus/Bergbahn. Das Parkhaus P12 Kornmarkt liegt direkt daneben. Für den Gipfel fahren Sie über die Umsteigestation Molkenkur weiter.',
    en: 'Use Rathaus/Bergbahn for the funicular’s lower station. The P12 Kornmarkt garage is next door. For the summit, change funiculars at Molkenkur.',
    zh: '前往缆车下站可在 Rathaus/Bergbahn 站下车，P12 Kornmarkt 停车库就在旁边。前往山顶需在 Molkenkur 换乘。',
  },
  studentenkarzer: {
    source: 'https://www.heicollections.uni-heidelberg.de/en/museums-collections/the-student-karzer',
    de: 'Regulär von Oktober bis Mai Mo–Sa 10:30–16 Uhr, von Juni bis September täglich 10–18 Uhr. Zeitkarten gibt es im UniShop. Das Kombiticket kostet 7,50 € regulär und 5 € ermäßigt; montags gilt ein eigener Karzer-Tarif.',
    en: 'Regular hours are Monday to Saturday, 10:30 am–4 pm, from October to May and daily 10 am–6 pm from June to September. Get timed tickets at the UniShop. The combined ticket is €7.50 full price or €5 reduced; a separate jail tariff applies on Mondays.',
    zh: '常规开放时间为 10 月至次年 5 月周一至周六 10:30–16:00，6 至 9 月每天 10:00–18:00。到大学商店购买分时段门票，联票全价 €7.50、优惠价 €5；周一另有禁闭室单独票价。',
  },
};
