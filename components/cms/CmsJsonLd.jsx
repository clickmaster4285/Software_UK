// components/cms/CmsJsonLd.jsx
// Page-level JSON-LD from the ERP (seo.schema): one <script> per object,
// rendered inside the page (never the root layout) so it only appears on this
// URL. "<" is escaped so the content can never close the script tag.
const isPlainObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);

export default function CmsJsonLd({ items }) {
    const list = (Array.isArray(items) ? items : []).filter(isPlainObject);
    if (!list.length)
        return null;
    return (<>
      {list.map((data, i) => (<script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}/>))}
    </>);
}
