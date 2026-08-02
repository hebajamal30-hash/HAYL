import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/contact-cta";
import { ProjectPlayer } from "@/components/project-player";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const project = getProject((await params).slug); return { title: project?.title ?? "Project" }; }

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug); if (!project) notFound();
  const index = projects.indexOf(project); const previous = projects[(index - 1 + projects.length) % projects.length]; const next = projects[(index + 1) % projects.length];
  return <><section className="project-hero"><Link className="text-link" href="/work"><ArrowLeft /> Back to Work</Link><div><p className="eyebrow">{project.category}</p><h1>{project.title}</h1></div></section><section className="project-player"><ProjectPlayer src={project.videoUrl} poster={project.poster} /></section><section className="project-info"><span>Project {project.number}</span><div><p className="eyebrow">Creative Production</p><p className="large-copy">A selected production from the HAYL portfolio.</p></div></section><nav className="project-nav" aria-label="Project navigation"><Link href={`/work/${previous.slug}`}><ArrowLeft /> Previous<span>{previous.title}</span></Link><Link href={`/work/${next.slug}`}>Next <ArrowRight /><span>{next.title}</span></Link></nav><ContactCta /></>;
}
