import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { contact } from "@/config/contact";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return <>
    <section className="page-hero contact-heading"><p className="eyebrow">Start a project</p><h1>Let’s create something<br /><em>meaningful.</em></h1></section>
    <section className="contact-layout">
      <aside>
        <p>Share what you are making, where you are in the process, and what support you need.</p>
        <div className="location"><MapPin /><span><b>HAYL Creative House</b>{contact.location}</span></div>
        {contact.phone && <a className="contact-phone" href={`tel:${contact.phone}`}><Phone /> {contact.phone}</a>}
        {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
        <div className="social-buttons" aria-label="Social media coming soon">
          <button type="button" disabled aria-label="Instagram — coming soon"><FaInstagram /> Instagram</button>
          <button type="button" disabled aria-label="Facebook — coming soon"><FaFacebookF /> Facebook</button>
        </div>
      </aside>
      <ContactForm />
    </section>
  </>;
}
