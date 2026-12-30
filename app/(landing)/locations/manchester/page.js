// /locations/manchester — supplied content; takes priority over locations/[slug].
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema, siteConfig } from '@/app/metadata-config';
import { withEditedPageSeo } from '@/lib/erp-edits';
import ManchesterLocationPage, {
  MANCHESTER_META_TITLE,
  MANCHESTER_META_DESCRIPTION,
  manchesterFaqSchemaItems,
} from '@/components/landing/locations/ManchesterLocationPage';

const PATH = '/locations/manchester';
const PAGE_URL = `${siteConfig.url}${PATH}`;

export const revalidate = 300;

export async function generateMetadata() {
  // Title and description are used verbatim (no brand suffix, no clamping).
  return withEditedPageSeo(PATH, {
    title: MANCHESTER_META_TITLE,
    description: MANCHESTER_META_DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
      title: MANCHESTER_META_TITLE,
      description: MANCHESTER_META_DESCRIPTION,
      url: PAGE_URL,
      siteName: siteConfig.name,
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: MANCHESTER_META_TITLE,
      description: MANCHESTER_META_DESCRIPTION,
    },
  });
}

export default function ManchesterPage() {
  return (
    <>
      <JsonLd
        schema={{
          ...serviceSchema('Software Development Services', MANCHESTER_META_DESCRIPTION, PAGE_URL),
          // Area served only: no Manchester office or address.
          areaServed: { '@type': 'City', name: 'Manchester' },
        }}
      />
      <JsonLd schema={faqSchema(manchesterFaqSchemaItems)} />
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' },
          { name: 'Manchester', url: PATH },
        ])}
      />
      <ManchesterLocationPage />
    </>
  );
}
