import type { Metadata } from "next";
import { VideoCard } from "@/components/video-card";
import { projects } from "@/data/projects";
export const metadata: Metadata = { title: "Work" };
export default function Work() { return <><section className="page-hero"><p className="eyebrow">Our work</p><h1>Selected productions.<br /><em>Distinctly HAYL.</em></h1><p className="lede">A collection of real projects spanning formats, stories, and screens.</p></section><section className="section"><div className="project-grid">{projects.map((project) => <VideoCard key={project.slug} project={project} />)}</div></section></>; }
