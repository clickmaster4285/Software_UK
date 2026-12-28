const title = 'Our Projects | Software Development Portfolio | Clickmasters';
const description =
  'Explore software projects built by Clickmasters, including ERP systems, CRM platforms, POS software and custom applications for businesses across 12+ industries.';
const url = 'https://clickmasterssoftwaredevelopmentcompany.co.uk/projects';

export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website' },
};

export default function ProjectsLayout({ children }) {
  return children;
}
