import { NextResponse } from "next/server";
import { aboutData } from "@/data/about";
import { siteConfig } from "@/data/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      page: "about",
      status: "ok",
      updatedAt: new Date().toISOString(),
      meta: {
        title: `About Us — ${siteConfig.companyName}`,
        description: aboutData.intro,
      },
      data: aboutData,
    },
    { status: 200 }
  );
}
