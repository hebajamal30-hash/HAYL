"use client";
export default function ErrorPage({ reset }: { reset: () => void }) { return <section className="not-found"><p className="eyebrow">Something interrupted the story</p><h1>Let’s take that<br />frame again.</h1><button className="button" onClick={reset}>Try again</button></section>; }
