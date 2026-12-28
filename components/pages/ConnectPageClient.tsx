import { ArrowUpRight, Mail } from "lucide-react";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";

type ConnectPageKind = "media" | "career";

interface ConnectPageClientProps {
  kind: ConnectPageKind;
}

const pageContent = {
  media: {
    eyebrow: "Media & Collaborate",
    code: "CONNECT",
    watermark: "PARTNERS",
    headline: "Media & Collaborate",
    intro:
      "Connect with Prosira for media inquiries, partnership proposals, interviews and collaboration opportunities.",
    sectionTitle: "Start a conversation",
    details:
      "Share a little about your publication, organization or collaboration idea, and our team will be in touch.",
    linkLabel: "Contact Prosira",
  },
  career: {
    eyebrow: "Build With Prosira",
    code: "CAREER",
    watermark: "GROW",
    headline: "Career",
    intro:
      "Interested in contributing to the future of digital trade? We welcome conversations with people who share that ambition.",
    sectionTitle: "Explore opportunities",
    details:
      "Send your profile, areas of interest and the kind of role you are looking for. Our team can follow up when there is a relevant opportunity.",
    linkLabel: "Contact about careers",
  },
} satisfies Record<ConnectPageKind, {
  eyebrow: string;
  code: string;
  watermark: string;
  headline: string;
  intro: string;
  sectionTitle: string;
  details: string;
  linkLabel: string;
}>;

export function ConnectPageClient({ kind }: ConnectPageClientProps) {
  const content = pageContent[kind];

  return (
    <>
      <PageHeaderBanner
        eyebrow={content.eyebrow}
        code={content.code}
        watermark={content.watermark}
        headline={content.headline}
        intro={content.intro}
      />
      <section className="border-b border-ink/12 bg-canvas-soft">
        <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <div className="border border-ink/12 bg-white/70 p-6 sm:p-9 lg:p-12">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-amberx-deep">
              {content.sectionTitle}
            </p>
            <p className="mt-3 max-w-2xl font-display text-lg leading-relaxed text-ink sm:text-xl">
              {content.details}
            </p>
            <a
              href="mailto:connect@prosira.in"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-ink px-5 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-amberx hover:text-ink"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              {content.linkLabel}
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
            <p className="mt-3 break-all font-mono text-xs text-ink-muted">
              connect@prosira.in
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
