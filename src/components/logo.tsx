"use client";

import Image from "next/image";
import { useState } from "react";

export function Logo({ light = false, priority = false }: { light?: boolean; priority?: boolean }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <span className="logo-fallback" aria-label="HAYL Creative House">HAYL <b>هيل</b></span>;
  return <Image src={light ? "/brand/HAYL-logo-white.png" : "/brand/HAYL-logo.svg"} alt="HAYL Creative House" width={178} height={68} priority={priority} className="brand-logo" onError={() => setMissing(true)} />;
}
