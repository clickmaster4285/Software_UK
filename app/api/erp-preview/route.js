// app/api/erp-preview/route.js
// The ERP page editor calls this to detect that the site supports the live
// preview (/erp-preview). No auth and no other data.
import { NextResponse } from "next/server";

export const dynamic = "force-static";

export function GET() {
  return NextResponse.json({ erpPreview: true });
}
