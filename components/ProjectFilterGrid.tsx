"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import FadeIn from "./FadeIn";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import type { ProjectMeta } from "@/lib/content";

const TABS = ["All", ...PROJECT_CATEGORIES] as const;

export default function ProjectFilterGrid({
  projects,
}: {
  projects: ProjectMeta[];
}) {
  const [active, setActive] = useState<(typeof TABS)[number]>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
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
