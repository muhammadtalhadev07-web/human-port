import { notFound } from "next/navigation";
import ProjectCaseClient from "./ProjectCaseClient";
import { projects } from "@/lib/data";

/* /projects/[slug] — one full case-study page per project, reached from
   the project rows and cards (no modal). Static: one page per project
   id, generated at build time. The page itself is a server component;
   the interactive shell (menu drawer) lives in ProjectCaseClient. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export default async function ProjectCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.id === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return <ProjectCaseClient project={project} next={next} />;
}
