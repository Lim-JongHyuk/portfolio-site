"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import FadeIn from "./FadeIn";
import { PROJECT_CATEGORIES, PROJECT_INDUSTRIES } from "@/lib/constants";
import type { ProjectMeta } from "@/lib/content";

const TYPE_TABS = ["All", ...PROJECT_CATEGORIES] as const;
const INDUSTRY_TABS = ["All", ...PROJECT_INDUSTRIES] as const;

function TypeFilter({
  active,
  onChange,
}: {
  active: (typeof TYPE_TABS)[number];
  onChange: (tab: (typeof TYPE_TABS)[number]) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {TYPE_TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={`rounded-full border px-4 py-1.5 text-sm transition-colors duration-200 ${
            active === tab
              ? "border-ink bg-ink text-paper"
              : "border-line text-muted hover:text-ink"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

// Lighter, text-only treatment so the industry refinement reads as a
// secondary filter rather than a second row of identical pill buttons.
function IndustryFilter({
  active,
  onChange,
}: {
  active: (typeof INDUSTRY_TABS)[number];
  onChange: (tab: (typeof INDUSTRY_TABS)[number]) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <span className="text-xs uppercase tracking-wide text-muted">업종</span>
      {INDUSTRY_TABS.flatMap((tab, i) => [
        i > 0 ? (
          <span key={`sep-${tab}`} aria-hidden="true" className="text-line">
            ·
          </span>
        ) : null,
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={`text-sm transition-colors duration-200 ${
            active === tab
              ? "text-ink underline underline-offset-4"
              : "text-muted hover:text-ink"
          }`}
        >
          {tab}
        </button>,
      ])}
    </div>
  );
}

export default function ProjectFilterGrid({
  projects,
}: {
  projects: ProjectMeta[];
}) {
  const [activeType, setActiveType] = useState<(typeof TYPE_TABS)[number]>("All");
  const [activeIndustry, setActiveIndustry] =
    useState<(typeof INDUSTRY_TABS)[number]>("All");

  const filtered = projects
    .filter((project) => activeType === "All" || project.category === activeType)
    .filter(
      (project) => activeIndustry === "All" || project.industry === activeIndustry,
    );

  return (
    <div>
      <div className="space-y-4">
        <TypeFilter active={activeType} onChange={setActiveType} />
        <IndustryFilter active={activeIndustry} onChange={setActiveIndustry} />
      </div>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        {filtered.map((project, i) => (
          <FadeIn key={project.slug} delay={i * 0.06}>
            <ProjectCard project={project} priority={i === 0} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
