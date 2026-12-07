import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { GuideLocale } from '@/lib/attraction-guides';
import { attractionTypes } from '@/lib/attraction-types';
import { attractionDirectory, attractionSlugs, getAttraction } from '@/lib/attraction-directory';
import { SITE_URL, localizedAlternates, ogLocale, SITE_LOCALES } from '@/lib/seo';

const isLocale = (locale: string): locale is GuideLocale => SITE_LOCALES.some(l => l === locale);
type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return SITE_LOCALES.flatMap(locale => attractionSlugs.map(slug => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const attraction = getAttraction(slug, locale);
  if (!attraction) return {};
  const { guide, photos } = attraction;
  const suffix = `/attractions/${slug}`;
  return {
    title: `${guide.name} | Old Bridge Heidelberg`,
    description: `${guide.subtitle}${locale === 'zh' ? '。' : '. '}${guide.intro.slice(0, 140)}`,
    alternates: localizedAlternates(locale, suffix),
    openGraph: {
      title: guide.name, description: guide.intro, url: `${SITE_URL}/${locale}${suffix}`,
      type: 'article', locale: ogLocale(locale),
      images: photos.map(photo => ({ url: `${SITE_URL}${photo.src}`, alt: guide.name })),
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const attraction = getAttraction(slug, locale);
  if (!attraction) notFound();
  setRequestLocale(locale);
  const { guide, photos, operator, visitorInfo, address, duration, access, hours, tickets, cultural, observe, route, arrival, map, additionalMap, source } = attraction;
  const visitDuration = locale === 'zh' ? duration.replace(/ min$/, ' 分钟') : duration;
  const labels = await getTranslations('nearbyAttractions');
  const aboutTitle = labels('about', { name: guide.name });
  const mapLabel = labels('directions', { name: guide.name });
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const u = messages.guideUi;
  const type = attractionTypes.get(slug);
  const kind = type && u.types[type];
  const others = attractionDirectory(locale).filter(entry => entry.slug !== slug);
  const sameArea = others.filter(entry => entry.area === attraction.area);
  const related = attraction.existing
    ? [...others.filter(entry => entry.existing), ...sameArea.filter(entry => !entry.existing).slice(0, 4)]
    : [...sameArea, ...others.filter(entry => entry.area !== attraction.area)].slice(0, 8);
  const h2 = 'font-display text-2xl sm:text-3xl font-semibold mb-4';
  const text = 'leading-relaxed text-base sm:text-lg';
  const siteUrl = `${SITE_URL}/${locale}/attractions/${slug}`;
  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction', name: guide.name, description: guide.intro,
        url: siteUrl, hasMap: map, mainEntityOfPage: siteUrl, address,
        image: photos.map(photo => `${SITE_URL}${photo.src}`),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: u.back, item: `${SITE_URL}/${locale}/attractions` },
          { '@type': 'ListItem', position: 2, name: guide.name, item: siteUrl },
        ],
      },
    ],
  };
  return <>
    <Header />
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />
      <section className="pt-32 pb-16 px-4 sm:px-6" style={{ background: 'var(--bg-tertiary)' }}>
        <div className="max-w-5xl mx-auto">
          <a href={`/${locale}/attractions`} className="text-sm underline" style={{ color: 'var(--accent)' }}>← {u.back}</a>
          <p className="uppercase tracking-widest text-sm mt-10 mb-3" style={{ color: 'var(--accent)' }}>{u.explore}</p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold mb-5" style={{ color: 'var(--text-primary)' }}>{guide.name}</h1>
          <p className="text-xl mb-8" style={{ color: 'var(--text-secondary)' }}>{guide.subtitle}</p>
          <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>{address} · {visitDuration}</p>
          <div className="flex flex-wrap gap-3 mb-6 text-sm">
            <a href={map} target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-2" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>★ {u.rating} ↗</a>
            <span className="rounded-full px-4 py-2" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>{u.hours}: {hours}</span>
          </div>
          <a href={map} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full text-white px-6 py-3" style={{ background: 'var(--accent)' }}>{mapLabel} ↗</a>
        </div>
      </section>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 space-y-16" style={{ color: 'var(--text-primary)' }}>
        <section className="rounded-2xl p-7 sm:p-10" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
          <h2 className={h2}>{attraction.existing ? u.about : aboutTitle}</h2>
          <p className={text}>{guide.about}</p>
          {!attraction.existing && <>
            <h3 className="text-xl font-semibold mt-5 mb-2">{u.history}</h3>
            <p className={text}>{guide.history}</p>
          </>}
          {operator && <p className="mt-4"><strong>{u.operator}</strong> · {operator}</p>}
        </section>
        <section><h2 className={h2}>{u.explore}</h2><p className={text}>{guide.intro}</p>
          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <div><h3 className="text-xl font-semibold mb-3">{u.tips}</h3><p className={text}>{guide.plan}</p></div>
            <div><h3 className="text-xl font-semibold mb-3">{u.highlights}</h3><ul className="list-disc pl-5 space-y-2">{guide.features.map(f => <li key={f}>{f}</li>)}</ul></div>
          </div>
        </section>
        <section id="guide-basics"><h2 className={h2}>{u.basic}</h2>
          <dl className="grid sm:grid-cols-2 gap-5 rounded-xl p-6" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <div><dt className="font-semibold">{u.location}</dt><dd className="mt-2"><a href={map} className="underline" style={{ color: 'var(--accent)' }}>{address} ↗</a></dd></div>
            <div><dt className="font-semibold">{u.time}</dt><dd className="mt-2">{visitDuration}</dd></div>
            {kind && <div><dt className="font-semibold">{u.kind}</dt><dd className="mt-2">{kind}</dd></div>}
            <div><dt className="font-semibold">{u.area}</dt><dd className="mt-2">{messages.attractions.areas[attraction.area]}</dd></div>
            <div><dt className="font-semibold">{u.hours}</dt><dd className="mt-2"><a href="#guide-hours" className="underline">{hours}</a></dd></div>
            <div><dt className="font-semibold">{u.tickets}</dt><dd className="mt-2"><a href="#guide-tickets" className="underline">{tickets}</a></dd></div>
            <div className="sm:col-span-2"><dt className="font-semibold">{u.access}</dt><dd className="mt-2"><a href="#visitor-notes" className="underline">{u.visitorNotes}</a></dd></div>
          </dl>
        </section>
        <section className="grid md:grid-cols-2 gap-8">
          <div id="guide-hours" className="scroll-mt-28"><h2 className={h2}>{u.hours}</h2><p className={text}>{hours}</p></div>
          <div id="guide-tickets" className="scroll-mt-28"><h2 className={h2}>{u.tickets}</h2><p className={text}>{tickets}</p></div>
        </section>
        {visitorInfo && <aside className="rounded-xl p-6" style={{ background: 'var(--bg-secondary)' }}>
          <p className={text}>{visitorInfo[locale]}</p>
          <a className="inline-block underline mt-3" href={visitorInfo.source} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{u.source} ↗</a>
        </aside>}
        <section><h2 className={h2}>{u.transit}</h2><p className={text}>{guide.transport}</p>
          <a className="inline-block underline mt-3" href="https://www.vrn.de/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{u.transitPlanner} ↗</a>
        </section>
        {arrival.length > 0 && <section><h2 className={h2}>{u.arrive}</h2><ul className="grid md:grid-cols-3 gap-4">{arrival.map((way, i) => <li key={i} className="rounded-xl p-5 leading-relaxed" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>{way}</li>)}</ul></section>}
        {attraction.existing && <section><h2 className={h2}>{u.history}</h2><p className={text}>{guide.history}</p></section>}
        <section><h2 className={h2}>{u.details}</h2><div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl p-6" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}><h3 className="font-semibold text-xl mb-3">{u.cultural}</h3><p className={text}>{cultural}</p></div>
          <div className="rounded-xl p-6" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}><h3 className="font-semibold text-xl mb-3">{u.observe}</h3><p className={text}>{observe}</p></div>
        </div></section>
        <section><h2 className={h2}>{u.route}</h2><ol className="grid gap-4">{route.map((step, i) => <li key={step} className="flex items-start gap-4 rounded-xl p-5" style={{ background: 'var(--bg-secondary)' }}><span className="rounded-full w-9 h-9 flex-shrink-0 flex items-center justify-center font-semibold text-white" style={{ background: 'var(--accent)' }}>{i + 1}</span><p className={text}>{step}</p></li>)}</ol></section>
        <section id="visitor-notes" className="scroll-mt-28"><h2 className={h2}>{u.notice}</h2><p className={text}>{access}</p></section>
        <section><h2 className={h2}>{u.photo}</h2><p className={text}>{guide.photo}</p></section>
        {photos.length > 0 && <section aria-labelledby="guide-photos">
          <h2 id="guide-photos" className={h2}>{labels('photos')}</h2>
          <div className={photos.length > 1 ? 'grid sm:grid-cols-2 gap-5' : 'max-w-3xl'}>
            {photos.map((photo, index) => <figure key={photo.src}>
              <img src={photo.src} alt={photos.length === 1 ? guide.name : `${guide.name} — ${index + 1}`} loading="lazy" className="w-full h-64 sm:h-72 object-cover rounded-xl" />
              <figcaption className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                Wikimedia Commons · <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(photo.credit.replaceAll(' ', '_'))}`} target="_blank" rel="noopener noreferrer">{photo.credit}</a>
              </figcaption>
            </figure>)}
          </div>
        </section>}
        <section><h2 className={h2}>{u.stay}</h2><p className={text}>{attraction.existing ? u.stayText : u.stayByArea[attraction.area]}</p></section>
        <section><h2 className={h2}>{u.reviews}</h2><p className={text}>{u.reviewsText}</p><a className="inline-block underline mt-3" href={map} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>{u.rating} ↗</a></section>
        <section id="guide-faq"><h2 className={h2}>{u.faq}</h2><div className="space-y-5">{guide.faq.map(([q, a]) => <div key={q} className="rounded-xl p-5" style={{ background: 'var(--bg-secondary)' }}><h3 className="font-semibold mb-2">{q}</h3><p>{a}</p></div>)}</div></section>
        <section><h2 className={h2}>{u.transport}</h2><p className={text}>{address}</p>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <a className="inline-block rounded-full px-6 py-3 text-white" style={{ background: 'var(--accent)' }} href={map} target="_blank" rel="noopener noreferrer">{mapLabel} ↗</a>
            {additionalMap && <a className="underline" style={{ color: 'var(--accent)' }} href={additionalMap.url} target="_blank" rel="noopener noreferrer">{additionalMap.name} ↗</a>}
          </div>
        </section>
        <section><h2 className={h2}>{u.nearby}</h2><div className="flex flex-wrap gap-4">{related.map(entry => <a key={entry.slug} href={`/${locale}/attractions/${entry.slug}`} className="rounded-full px-5 py-3" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>{entry.name} →</a>)}</div>
          <a className="inline-block underline mt-5" href={`/${locale}/attractions`} style={{ color: 'var(--accent)' }}>{u.back} →</a>
        </section>
        <section><h2 className={h2}>{u.source}</h2><a href={source} target="_blank" rel="noopener noreferrer" className="underline break-all" style={{ color: 'var(--accent)' }}>{source} ↗</a></section>
      </div>
    </main>
    <Footer />
  </>;
}
