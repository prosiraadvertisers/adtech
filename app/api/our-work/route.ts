import { NextResponse } from "next/server";
import { ourWorkData } from "@/data/our-work";
import { siteConfig } from "@/data/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      page: "our-work",
      status: "ok",
      updatedAt: new Date().toISOString(),
      meta: {
        title: `Our Work — ${siteConfig.companyName}`,
        description: ourWorkData.intro,
      },
      data: ourWorkData,
    },
    { status: 200 }
  );
}
