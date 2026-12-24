import { NextResponse } from "next/server";
import { homeData } from "@/data/home";
import { siteConfig } from "@/data/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      page: "home",
      status: "ok",
      updatedAt: new Date().toISOString(),
      meta: {
        title: `${siteConfig.companyName} — ${siteConfig.tagline}`,
        description: siteConfig.description,
      },
      data: homeData,
    },
    { status: 200 }
  );
}
