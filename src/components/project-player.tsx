"use client";

import { useState } from "react";

export function ProjectPlayer({ src, poster }: { src: string | null; poster: string | null }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <div className="project-video-fallback">Video unavailable</div>;
  return <div className="project-video-shell">
    <video controls playsInline preload="metadata" poster={poster ?? undefined} onCanPlay={() => setReady(true)} onError={() => setFailed(true)}><source src={src} type="video/mp4" />Your browser does not support video playback.</video>
    {!ready && <span className="video-loading" aria-label="Loading video"><i /></span>}
  </div>;
}
