import Link from "next/link";
import { contact } from "@/config/contact";
import { navigation } from "@/data/navigation";
import { services } from "@/data/services";
import { Logo } from "./logo";

export function Footer() {
  return <footer className="footer">
    <div className="footer-brand"><Logo light /><p>Stories made with purpose. Visuals crafted with care.</p><strong>Halal Media Production</strong></div>
    <div><p className="eyebrow">Navigate</p>{navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</div>
    <div><p className="eyebrow">Services</p>{services.slice(0, 5).map((service) => <Link key={service.name} href="/services">{service.name}</Link>)}</div>
    <div><p className="eyebrow">Based in</p><p>{contact.location}</p>{contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}</div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} HAYL Creative House</span><span lang="ar">هيل</span></div>
  </footer>;
}
