"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";

export function VideoCard({ project }: { project: Project }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !project.videoUrl) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSource(project.videoUrl);
        if (!reduced) videoRef.current?.play().catch(() => {});
      } else {
        videoRef.current?.pause();
      }
    }, { threshold: .65, rootMargin: "160px 0px" });
    observer.observe(frame);
    return () => observer.disconnect();
  }, [project.videoUrl]);

  return <Link className="project-card" href={`/work/${project.slug}`} aria-label={`View ${project.title}`}>
    <div ref={frameRef} className={`video-frame${failed || !project.videoUrl ? " video-frame-error" : ""}`} style={{ aspectRatio: `${project.width} / ${project.height}` }}>
      {source && !failed && <video ref={videoRef} muted loop playsInline preload="metadata" poster={project.poster ?? undefined} onCanPlay={() => setReady(true)} onError={() => setFailed(true)}><source src={source} type="video/mp4" />Your browser does not support video.</video>}
      {!ready && !failed && project.videoUrl && <span className="video-loading" aria-label="Loading video"><i /></span>}
      {(failed || !project.videoUrl) && <span className="video-unavailable">Video unavailable</span>}
      <span className="play-cue"><Play size={18} fill="currentColor" /></span>
    </div>
    <div className="project-meta"><h3>{project.title}</h3><span>{project.category}</span></div>
  </Link>;
}
