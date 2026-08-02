import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { VideoCard } from "@/components/video-card";
import { ContactCta } from "@/components/contact-cta";
import { projects } from "@/data/projects";
import { process } from "@/data/process";

const serviceDetails = [
  { title: "Talent Management and Marketing", description: "We proudly showcase a curated roster of talented artists and content creators from the Levant, celebrated for their creativity, authenticity, and global reach." },
  { title: "Social Media Account Management", description: "We proudly showcase a curated roster of talented artists and content creators from the Levant, celebrated for their creativity, authenticity, and global reach." },
  { title: "Visual Communication", description: "Transform your brand with our comprehensive visual communication services. We focus on creating a cohesive and powerful brand identity that resonates with your target audience and stands the test of time." },
  { title: "Website and App Development", description: "Craft a standout digital presence with our website and app development services. We design and build user-friendly websites and applications to suit your needs and enhance user experience." },
  { title: "Productions", description: "Discover the essence of storytelling in our production services. With a dedicated focus on photography, videography, and social media content creation, we excel in giving life to your narrative with exceptional finesse." },
  { title: "Creative Content Creation", description: "We specialize in crafting inventive content strategies that deeply resonate with your audience. From ideation to execution, we ensure every concept is both engaging and aligned with your brand's vision." },
];

export default function Home() {
  return <>
    <section className="hero"><div className="hero-mark"><Logo priority /></div><div className="hero-orbit" aria-hidden="true" />
      <div className="hero-copy"><p className="eyebrow">Creative production · Amman, Jordan</p><h1>Stories with purpose.<br /><em>Visuals with impact.</em></h1><p className="lede">HAYL is a creative production house crafting cinematic content, meaningful campaigns, and memorable visual experiences.</p><div className="actions"><Link className="button" href="/work">View Our Work</Link><Link className="button ghost" href="/contact">Start a Project</Link></div></div>
      <a className="scroll-cue" href="#selected"><ArrowDown /> Scroll to explore</a>
    </section>
    <section id="selected" className="section"><Reveal className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Made to be<br />remembered.</h2></div><Link className="text-link" href="/work">View all work <ArrowRight /></Link></Reveal><div className="project-grid selected">{projects.slice(0, 6).map((project) => <VideoCard key={project.slug} project={project} />)}</div></section>
    <section className="split-section"><Reveal><p className="eyebrow">About HAYL</p><h2>One creative house.<br />Many disciplines.</h2></Reveal><Reveal><p className="large-copy">HAYL brings together a team of highly skilled professionals with extensive experience in marketing, television production, creative campaigns, and outdoor advertising. United under one creative house, we deliver thoughtful, high-quality work tailored to every client.</p><Link className="text-link" href="/about">Discover our story <ArrowRight /></Link></Reveal></section>
    <section className="section services-detail-section"><div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Our Services</h2></div></div><div className="services-detail-grid">{serviceDetails.map((service, i) => <article key={service.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{service.title}</h3><p>{service.description}</p></article>)}</div></section>
    <section className="section"><p className="eyebrow">Our process</p><h2>From first thought<br />to final frame.</h2><div className="process-line">{process.map((step, i) => <div key={step}><span>{String(i + 1).padStart(2, "0")}</span><h3>{step}</h3></div>)}</div></section>
    <ContactCta />
  </>;
}
