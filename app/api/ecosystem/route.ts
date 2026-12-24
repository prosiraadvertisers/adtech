import { NextResponse } from "next/server";
import { ecosystemData } from "@/data/ecosystem";
import { siteConfig } from "@/data/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      page: "ecosystem",
      status: "ok",
      updatedAt: new Date().toISOString(),
      meta: {
        title: `Our Ecosystem — ${siteConfig.companyName}`,
        description: ecosystemData.intro,
      },
      data: ecosystemData,
    },
    { status: 200 }
  );
}
