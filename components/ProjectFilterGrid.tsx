"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import FadeIn from "./FadeIn";
import { PROJECT_CATEGORIES, PROJECT_INDUSTRIES } from "@/lib/constants";
import type { ProjectMeta } from "@/lib/content";

const TYPE_TABS = ["All", ...PROJECT_CATEGORIES] as const;
const INDUSTRY_TABS = ["All", ...PROJECT_INDUSTRIES] as const;

function FilterRow<T extends string>({
  label,
  tabs,
  active,
  onChange,
}: {
  label: string;
  tabs: readonly T[];
  active: T;
  onChange: (tab: T) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs uppercase tracking-wide text-muted">
        {label}
      </span>
      {tabs.map((tab) => (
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
      <div className="space-y-3">
        <FilterRow label="Type" tabs={TYPE_TABS} active={activeType} onChange={setActiveType} />
        <FilterRow
          label="Industry"
          tabs={INDUSTRY_TABS}
          active={activeIndustry}
          onChange={setActiveIndustry}
        />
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
