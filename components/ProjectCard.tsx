import Link from "next/link";
import Placeholder from "./Placeholder";
import type { ProjectMeta } from "@/lib/content";

export default function ProjectCard({ project }: { project: ProjectMeta }) {
  return (
    <Link href={`/project/${project.slug}`} className="group block">
      <div className="overflow-hidden">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt=""
            className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <Placeholder
            label={project.title}
            className="w-full transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}
      </div>
      <h3 className="mt-4 text-base font-medium transition-transform duration-200 group-hover:translate-x-0.5">
        {project.title}
      </h3>
      <p className="mt-1 text-sm text-muted">{project.summary}</p>
    </Link>
  );
}
