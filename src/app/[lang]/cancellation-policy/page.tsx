import { Metadata } from 'next';
import { getCancellationPolicy } from '@/lib/supabase';
import { locales, localePathMap, resolveLocale } from '@/lib/i18n-config';
import { ogImage } from '@/lib/og';
import { PAGE_TITLES, PAGE_DESCS, PAGE_KEYWORDS, UI } from './i18n';

// Content is the legal_documents row edited in web-admin (條約文件管理), so a
// change there reaches this page within the revalidate window.
export const revalidate = 3600;

const PATH = '/cancellation-policy';

export function generateStaticParams() {
  return locales.map((l) => ({ lang: localePathMap[l] || l }));
}

function buildAlternates() {
  const languages: Record<string, string> = { 'x-default': `https://relaygo.pro${PATH}` };
  for (const locale of locales) {
    const seg = localePathMap[locale];
    languages[locale] = seg ? `https://relaygo.pro/${seg}${PATH}` : `https://relaygo.pro${PATH}`;
  }
  return languages;
}

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  const locale = resolveLocale(params.lang);
  const seg = localePathMap[locale];
  const canonical = seg ? `https://relaygo.pro/${seg}${PATH}` : `https://relaygo.pro${PATH}`;

  return {
    title: PAGE_TITLES[locale],
    description: PAGE_DESCS[locale],
    keywords: PAGE_KEYWORDS[locale],
    openGraph: {
      title: PAGE_TITLES[locale],
      description: PAGE_DESCS[locale],
      type: 'website',
      url: canonical,
      siteName: 'RelayGo',
      locale: locale.replace('-', '_'),
      images: [ogImage(locale)],
    },
    twitter: {
      card: 'summary_large_image',
      title: PAGE_TITLES[locale],
      description: PAGE_DESCS[locale],
      images: [ogImage(locale).url],
    },
    alternates: { canonical, languages: buildAlternates() },
  };
}

export default async function CancellationPolicyPage({ params }: { params: { lang: string } }) {
  const locale = resolveLocale(params.lang);
  const t = (key: string) => UI[key][locale];
  const langPrefix = localePathMap[locale] ? `/${localePathMap[locale]}` : '';
  const canonical = `https://relaygo.pro${langPrefix}${PATH}`;

  const doc = await getCancellationPolicy();
  const i18n = doc?.content_i18n || {};
  const own = i18n[locale];
  const html = own || i18n.en || i18n['zh-TW'] || doc?.content || '';
  const showLangNote = !own && Boolean(t('langNote'));
  const updated = doc?.updated_at ? doc.updated_at.slice(0, 10) : '';

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('bcHome'), item: `https://relaygo.pro${langPrefix || '/'}` },
      { '@type': 'ListItem', position: 2, name: t('h1'), item: canonical },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <section className="pricing-page">
        <div className="pricing-page-inner">
          <nav className="pricing-crumbs" aria-label="Breadcrumb">
            <a href={langPrefix || '/'}>{t('bcHome')}</a>
            <span aria-hidden="true"> / </span>
            <span>{t('h1')}</span>
          </nav>

          <h1 className="pricing-page-h1">{t('h1')}</h1>
          <p className="pricing-page-intro">{t('intro')}</p>
          {showLangNote && <p className="pricing-page-note">{t('langNote')}</p>}

          {html ? (
            <div className="legal-doc-body" dangerouslySetInnerHTML={{ __html: html }} />
          ) : (
            <p className="pricing-page-body">{t('unavailable')}</p>
          )}

          {updated && <p className="pricing-page-note">{t('updated')}：{updated}</p>}
          <p className="pricing-page-note">{t('contact')}</p>
        </div>
      </section>
    </>
  );
}
