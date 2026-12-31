// /locations/birmingham — supplied content; takes priority over locations/[slug].
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema, siteConfig } from '@/app/metadata-config';
import { withEditedPageSeo } from '@/lib/erp-edits';
import BirminghamLocationPage, {
  BIRMINGHAM_META_TITLE,
  BIRMINGHAM_META_DESCRIPTION,
  birminghamFaqSchemaItems,
} from '@/components/landing/locations/BirminghamLocationPage';

const PATH = '/locations/birmingham';
const PAGE_URL = `${siteConfig.url}${PATH}`;

export const revalidate = 300;

export async function generateMetadata() {
  // Title and description are used verbatim (no brand suffix, no clamping).
  return withEditedPageSeo(PATH, {
    title: BIRMINGHAM_META_TITLE,
    description: BIRMINGHAM_META_DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
      title: BIRMINGHAM_META_TITLE,
      description: BIRMINGHAM_META_DESCRIPTION,
      url: PAGE_URL,
      siteName: siteConfig.name,
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: BIRMINGHAM_META_TITLE,
      description: BIRMINGHAM_META_DESCRIPTION,
    },
  });
}

export default function BirminghamPage() {
  return (
    <>
      <JsonLd
        schema={{
          ...serviceSchema('Software Development Services', BIRMINGHAM_META_DESCRIPTION, PAGE_URL),
          // Area served only: no Birmingham office or address.
          areaServed: { '@type': 'City', name: 'Birmingham' },
        }}
      />
      <JsonLd schema={faqSchema(birminghamFaqSchemaItems)} />
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' },
          { name: 'Birmingham', url: PATH },
        ])}
      />
      <BirminghamLocationPage />
    </>
  );
}
