// /locations/london — supplied content; takes priority over locations/[slug].
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema, siteConfig } from '@/app/metadata-config';
import { withEditedPageSeo } from '@/lib/erp-edits';
import LondonLocationPage, {
  LONDON_META_TITLE,
  LONDON_META_DESCRIPTION,
  londonFaqSchemaItems,
} from '@/components/landing/locations/LondonLocationPage';

const PATH = '/locations/london';
const PAGE_URL = `${siteConfig.url}${PATH}`;

export const revalidate = 300;

export async function generateMetadata() {
  // Title and description are used verbatim (no brand suffix, no clamping).
  return withEditedPageSeo(PATH, {
    title: LONDON_META_TITLE,
    description: LONDON_META_DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
      title: LONDON_META_TITLE,
      description: LONDON_META_DESCRIPTION,
      url: PAGE_URL,
      siteName: siteConfig.name,
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: LONDON_META_TITLE,
      description: LONDON_META_DESCRIPTION,
    },
  });
}

export default function LondonPage() {
  return (
    <>
      <JsonLd
        schema={{
          ...serviceSchema('Software Development Services', LONDON_META_DESCRIPTION, PAGE_URL),
          // Area served only: no London office or address.
          areaServed: { '@type': 'City', name: 'London' },
        }}
      />
      <JsonLd schema={faqSchema(londonFaqSchemaItems)} />
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' },
          { name: 'London', url: PATH },
        ])}
      />
      <LondonLocationPage />
    </>
  );
}
