import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { services } from "@/data/services";
export const metadata: Metadata = { title: "Services" };
export default function Services() { return <><section className="page-hero"><p className="eyebrow">Services</p><h1>Built around the idea.<br /><em>Finished with care.</em></h1><p className="lede">From first thinking to final delivery, HAYL brings strategy, production, and visual craft together under one roof.</p></section><section className="section service-list">{services.map((service, i) => { const Icon = service.icon; return <article key={service.name}><span className="service-number">{String(i + 1).padStart(2, "0")}</span><Icon aria-hidden="true" /><div><h2>{service.name}</h2><p>{service.description}</p></div><p className="deliverables"><b>Typical deliverables</b>{service.deliverables}</p></article>; })}</section><ContactCta /></>; }
