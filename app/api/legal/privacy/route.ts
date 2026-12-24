import { NextResponse } from "next/server";
import { privacyData } from "@/data/legal";
import { siteConfig } from "@/data/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      page: "privacy-policy",
      status: "ok",
      updatedAt: new Date().toISOString(),
      meta: {
        title: `Privacy Policy — ${siteConfig.companyName}`,
        description: privacyData.intro,
      },
      data: privacyData,
    },
    { status: 200 }
  );
}
