import { useLocale, useTranslations } from 'next-intl';
import { getAttraction } from '@/lib/attraction-directory';
import type { GuideLocale } from '@/lib/attraction-guides';
import { sightsHref } from '@/lib/seo';

const featuredSlugs = ['marktplatz', 'neckarwiese', 'maerchenparadies', 'burgfeste-dilsberg'];

export default function NearbyAttractions() {
  const locale = useLocale() as GuideLocale;
  const t = useTranslations('nearbyAttractions');
  const directoryHref = sightsHref(locale);

  return (
    <section id="nearby-attractions" aria-labelledby="nearby-attractions-title" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 id="nearby-attractions-title" className="font-display text-3xl sm:text-4xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredSlugs.map(slug => {
            const attraction = getAttraction(slug, locale);
            if (!attraction) return null;
            const { name, subtitle } = attraction.guide;
            return (
              <a key={slug} href={`${directoryHref}/${slug}`} className="rounded-xl p-6" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
                <h3 className="font-display text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{subtitle}</p>
              </a>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <a href={directoryHref} className="inline-block rounded-full px-8 py-3 font-medium text-white transition-all hover:opacity-90" style={{ background: 'var(--accent)' }}>
            {t('all')} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
