"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PageHeaderBanner } from "@/components/ui/PageHeaderBanner";
import { TeamMemberCard } from "@/components/team/TeamMemberCard";
import type { TeamMember } from "@/data/team";

gsap.registerPlugin(ScrollTrigger);

interface TeamPageClientProps {
  members: TeamMember[];
}

export function TeamPageClient({ members }: TeamPageClientProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const list = listRef.current;
    if (!list) return;

    const context = gsap.context(() => {
      list.querySelectorAll<HTMLElement>(".team-member-card").forEach((card) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    }, list);

    return () => context.revert();
  }, []);

  return (
    <>
      <PageHeaderBanner
        eyebrow="The People Behind Prosira"
        code="TEAM"
        watermark="PEOPLE"
        headline="Our Team"
        intro="Meet the people building connections across the global trade ecosystem."
      />
      <section
        aria-label="Prosira team members"
        className="border-b border-ink/12 bg-canvas-soft"
      >
        <div className="mx-auto max-w-[1100px] px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-20">
          <div ref={listRef} className="flex flex-col gap-3 sm:gap-4">
            {members.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
