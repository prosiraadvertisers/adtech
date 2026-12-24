import { NextResponse } from "next/server";
import { termsData } from "@/data/legal";
import { siteConfig } from "@/data/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      page: "terms",
      status: "ok",
      updatedAt: new Date().toISOString(),
      meta: {
        title: `Terms & Conditions — ${siteConfig.companyName}`,
        description: termsData.intro,
      },
      data: termsData,
    },
    { status: 200 }
  );
}
