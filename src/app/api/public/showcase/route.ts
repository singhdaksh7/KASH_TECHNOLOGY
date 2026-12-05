import { NextResponse } from "next/server";
import { getPublicShowcaseData } from "@/lib/cms/showcase";

export const revalidate = 60;

export async function GET() {
  const data = await getPublicShowcaseData();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=300",
    },
  });
}
