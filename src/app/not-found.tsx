import Link from "next/link";
export default function NotFound() { return <section className="not-found"><span>404</span><p className="eyebrow">Frame not found</p><h1>This story lives<br />somewhere else.</h1><Link className="button" href="/">Return Home</Link></section>; }
