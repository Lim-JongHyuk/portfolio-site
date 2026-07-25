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

  const meta = [
    { label: "Year", value: project.year },
    { label: "Type", value: project.type },
    { label: "Client", value: project.client },
    { label: "Timeline", value: project.timeline },
  ];

  return (
    <article className="px-6 py-16 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-content">
        <span className="text-xs uppercase tracking-widest text-muted">
          {project.category}
        </span>
        <h1 className="mt-4 text-2xl font-medium sm:text-4xl">{project.title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          {project.intro}
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-y-6 border-y border-line py-6 text-sm sm:grid-cols-4">
          {meta.map((item) => (
            <div key={item.label}>
              <dt className="text-xs uppercase tracking-wide text-muted">
                {item.label}
              </dt>
              <dd className="mt-1">{item.value}</dd>
            </div>
          ))}
        </dl>

        {project.sections.length > 0 ? (
          <div className="mt-16 space-y-16 sm:space-y-24">
            {project.sections.map((section, index) => {
              const image =
                section.image || (index === 0 ? project.thumbnail : undefined);
              return (
                <section key={index}>
                  {image ? (
                    <img
                      src={image}
                      alt=""
                      className="aspect-[16/9] w-full object-cover"
                    />
                  ) : (
                    <Placeholder
                      label={project.title}
                      aspect=""
                      className="w-full aspect-[16/9]"
                    />
                  )}
                  {section.bodyHtml && (
                    <div
                      className="prose-content mx-auto mt-8 max-w-2xl text-base leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
                    />
                  )}
                </section>
              );
            })}
          </div>
        ) : (
          <>
            {project.thumbnail ? (
              <img
                src={project.thumbnail}
                alt=""
                className="mt-16 aspect-[16/9] w-full object-cover"
              />
            ) : (
              <Placeholder
                label={project.title}
                className="mt-16 w-full aspect-[16/9]"
              />
            )}
            <div
              className="prose-content mx-auto mt-12 max-w-2xl text-base leading-relaxed"
              dangerouslySetInnerHTML={{ __html: project.contentHtml }}
            />
          </>
        )}
      </div>
    </article>
  );
}
