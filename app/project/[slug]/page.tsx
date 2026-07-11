import { notFound } from "next/navigation";
import Placeholder from "@/components/Placeholder";
import { getAllProjects, getProjectBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const project = await getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <article className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <h1 className="text-2xl font-medium sm:text-4xl">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          {project.intro}
        </p>

        <Placeholder label={project.title} className="mt-12 w-full aspect-[16/9]" />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_240px]">
          <div>
            <div
              className="prose-content max-w-2xl text-base leading-relaxed"
              dangerouslySetInnerHTML={{ __html: project.contentHtml }}
            />
            <span className="mt-8 inline-block rounded-full border border-line px-3 py-1 text-xs uppercase tracking-wide text-muted">
              {project.category}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-y-6 border-t border-line pt-6 text-sm lg:grid-cols-1">
            <div>
              <dt className="text-xs uppercase text-muted">Year</dt>
              <dd className="mt-1">{project.year}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-muted">Type</dt>
              <dd className="mt-1">{project.type}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-muted">Client</dt>
              <dd className="mt-1">{project.client}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-muted">Timeline</dt>
              <dd className="mt-1">{project.timeline}</dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}
