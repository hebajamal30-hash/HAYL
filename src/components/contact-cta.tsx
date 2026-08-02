import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function ContactCta() { return <section className="contact-cta"><p className="eyebrow">Start a conversation</p><h2>Let’s create something<br />meaningful.</h2><Link className="text-link" href="/contact">Tell us about your project <ArrowUpRight /></Link></section>; }
