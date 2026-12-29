"use client";

import { usePathname } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getHubChild } from "@/data/service-hubs";

// Site-wide Organization schema. The child service pages in data/service-hubs.js
// and /our-team must not claim a UK address, so the address is left out there.
// Every other page gets the schema unchanged.
export default function OrganizationJsonLd({ schema }) {
  const pathname = usePathname();
  if (pathname !== "/our-team" && !getHubChild(pathname)) return <JsonLd schema={schema} />;

  const withoutAddress = { ...schema };
  delete withoutAddress.address;
  return <JsonLd schema={withoutAddress} />;
}
