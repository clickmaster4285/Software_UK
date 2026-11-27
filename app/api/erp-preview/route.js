// app/api/erp-preview/route.js
// The ERP backend calls this to detect that the site supports the live
// editor preview (/erp-preview). No auth and no other data.
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ erpPreview: true }, { headers: { "Cache-Control": "no-store" } });
}
