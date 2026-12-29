"use client";

import { usePathname } from "next/navigation";
import { MapPin } from "lucide-react";
import { getHubChild } from "@/data/service-hubs";

// Footer location line. Not shown on the child service pages in
// data/service-hubs.js or on /our-team, which must not claim a UK location.
export default function FooterLocation() {
  const pathname = usePathname();
  if (pathname === "/our-team" || getHubChild(pathname)) return null;

  return (
    <li className="flex items-start gap-3 text-white/60 text-sm font-body">
      <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
      <span>London, United Kingdom</span>
    </li>
  );
}
