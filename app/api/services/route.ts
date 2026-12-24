import { NextResponse } from "next/server";
import { servicesData } from "@/data/services";
import { siteConfig } from "@/data/site";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      page: "services",
      status: "ok",
      updatedAt: new Date().toISOString(),
      meta: {
        title: `What We Do — ${siteConfig.companyName}`,
        description: servicesData.intro,
      },
      data: servicesData,
    },
    { status: 200 }
  );
}
