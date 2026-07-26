import { notFound, redirect } from "next/navigation";
import ProjectDetail from "@/components/ProjectDetail";
import { getAllProjects, getProjectBySlug } from "@/lib/content";

export async function generateStaticParams() {
  const projects = getAllProjects().filter((project) => project.splitSections);
  const params: { slug: string; part: string }[] = [];

  for (const project of projects) {
    const full = await getProjectBySlug(project.slug);
    const total = full?.sections.length ?? 0;
    for (let part = 2; part <= total; part += 1) {
      params.push({ slug: project.slug, part: String(part) });
    }
  }

  return params;
}

export default async function ProjectPartPage({
  params,
}: {
  params: { slug: string; part: string };
}) {
  const project = await getProjectBySlug(params.slug);
  if (!project || !project.splitSections) notFound();

  const partNumber = Number(params.part);
  if (!Number.isInteger(partNumber) || partNumber < 1 || partNumber > project.sections.length) {
    notFound();
  }
  if (partNumber === 1) {
    redirect(`/project/${params.slug}`);
  }

  return <ProjectDetail project={project} part={partNumber} />;
}
