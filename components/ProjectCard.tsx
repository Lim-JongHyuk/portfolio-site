import Image from "next/image";
import Link from "next/link";
import Placeholder from "./Placeholder";
import type { ProjectMeta } from "@/lib/content";

export default function ProjectCard({
  project,
  priority = false,
}: {
  project: ProjectMeta;
  priority?: boolean;
}) {
  return (
    <Link href={`/project/${project.slug}`} className="group block">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt=""
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            priority={priority}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <Placeholder
            label={project.title}
            aspect=""
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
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
