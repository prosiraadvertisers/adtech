"use client";

import Image from "next/image";
import { ChevronDown, ChevronUp, Linkedin } from "lucide-react";
import { useState } from "react";
import type { TeamMember } from "@/data/team";

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="team-member-card flex min-w-0 flex-col items-center gap-6 border-2 border-ink/12 bg-white/70 p-5 sm:p-6 lg:flex-row lg:gap-8 lg:p-8">
      <div className="flex aspect-[4/5] w-full max-w-[280px] shrink-0 items-end justify-center overflow-hidden rounded-sm bg-black lg:w-[280px]">
        <Image
          src={member.image}
          alt={member.name}
          width={280}
          height={400}
          className="h-full w-full object-contain"
          sizes="(max-width: 1023px) 280px, 280px"
        />
      </div>

      <div className="min-w-0 flex-1 py-1">
        <h2 className="break-words font-display text-lg font-semibold uppercase leading-tight text-ink sm:text-2xl lg:text-3xl">
          {member.name}
        </h2>
        <p className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-amberx-deep sm:text-[10px] sm:tracking-[0.18em]">
          {member.designation}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:mt-3 sm:max-w-2xl sm:text-sm">
          {member.description}
        </p>

        {expanded && (
          <p className="mt-4 max-w-2xl text-xs leading-relaxed text-ink-muted sm:text-sm">
            {member.expandedDescription}
          </p>
        )}

        <div className="mt-5 flex items-center gap-5">
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amberx-deep transition-colors hover:text-amberx"
              aria-label={`${member.name}'s LinkedIn profile`}
            >
              <Linkedin className="h-5 w-5" />
            </a>
          )}
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-amberx-deep transition-colors hover:text-amberx"
            aria-expanded={expanded}
          >
            <span>{expanded ? "Show Less" : "More"}</span>
            {expanded ? (
              <ChevronUp aria-hidden="true" className="h-4 w-4" />
            ) : (
              <ChevronDown aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
