import { NextResponse } from "next/server";
import { contactData } from "@/data/contact";
import { siteConfig } from "@/data/site";
import { getRecentSubmissionsCount, saveContactSubmission } from "@/lib/contactStore";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      page: "contact",
      status: "ok",
      updatedAt: new Date().toISOString(),
      meta: {
        title: `Contact Us — ${siteConfig.companyName}`,
        description: contactData.intro,
      },
      data: contactData,
      metrics: {
        inquiriesLogged: getRecentSubmissionsCount(),
      },
    },
    { status: 200 }
  );
}

interface ContactPayload {
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  inquiryType?: unknown;
  message?: unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const inquiryType =
      typeof body.inquiryType === "string" && body.inquiryType.trim()
        ? body.inquiryType.trim()
        : "General Inquiry";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = "Please enter your full name.";
    if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid business email.";
    if (message.length < 10) errors.message = "Please share at least 10 characters about your inquiry.";

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          status: "error",
          message: "Please review the highlighted fields.",
          errors,
        },
        { status: 400 }
      );
    }

    const saved = saveContactSubmission({
      name,
      company: company || undefined,
      email,
      phone: phone || undefined,
      inquiryType,
      message,
    });

    return NextResponse.json(
      {
        status: "ok",
        message: "Thank you for reaching out. Our team at Prosira Adtech will connect with you shortly.",
        referenceId: saved.id,
        createdAt: saved.createdAt,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        status: "error",
        message: "Unable to process your inquiry right now. Please email connect@prosira.in directly.",
      },
      { status: 400 }
    );
  }
}
