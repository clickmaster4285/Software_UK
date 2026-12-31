// /locations/leeds — supplied content; takes priority over locations/[slug].
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema, faqSchema, serviceSchema, siteConfig } from '@/app/metadata-config';
import { withEditedPageSeo } from '@/lib/erp-edits';
import LeedsLocationPage, {
  LEEDS_META_TITLE,
  LEEDS_META_DESCRIPTION,
  leedsFaqSchemaItems,
} from '@/components/landing/locations/LeedsLocationPage';

const PATH = '/locations/leeds';
const PAGE_URL = `${siteConfig.url}${PATH}`;

export const revalidate = 300;

export async function generateMetadata() {
  // Title and description are used verbatim (no brand suffix, no clamping).
  return withEditedPageSeo(PATH, {
    title: LEEDS_META_TITLE,
    description: LEEDS_META_DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
      title: LEEDS_META_TITLE,
      description: LEEDS_META_DESCRIPTION,
      url: PAGE_URL,
      siteName: siteConfig.name,
      locale: 'en_GB',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: LEEDS_META_TITLE,
      description: LEEDS_META_DESCRIPTION,
    },
  });
}

export default function LeedsPage() {
  return (
    <>
      <JsonLd
        schema={{
          ...serviceSchema('Software Development Services', LEEDS_META_DESCRIPTION, PAGE_URL),
          // Area served only: no Leeds office or address.
          areaServed: { '@type': 'City', name: 'Leeds' },
        }}
      />
      <JsonLd schema={faqSchema(leedsFaqSchemaItems)} />
      <JsonLd
        schema={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' },
          { name: 'Leeds', url: PATH },
        ])}
      />
      <LeedsLocationPage />
    </>
  );
}
