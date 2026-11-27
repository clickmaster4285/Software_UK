// lib/erp-admin-origins.js
// ERP dashboard origins allowed to show /erp-preview in an iframe and to send
// it refresh messages (env ERP_ADMIN_ORIGINS, comma-separated). Not a secret:
// it is also passed to the preview's client component. Used by
// next.config.mjs (frame-ancestors) and app/(landing)/erp-preview.

const DEFAULT_ERP_ADMIN_ORIGINS = "https://erp.clickmasters.pk";

/** Valid http(s) origins ("https://host[:port]"), deduplicated. */
export function getErpAdminOrigins(raw = process.env.ERP_ADMIN_ORIGINS ?? DEFAULT_ERP_ADMIN_ORIGINS) {
  const origins = String(raw)
    .split(",")
    .map((value) => {
      try {
        const url = new URL(value.trim());
        return /^https?:$/.test(url.protocol) ? url.origin : "";
      } catch {
        return "";
      }
    })
    .filter(Boolean);
  return [...new Set(origins)];
}
