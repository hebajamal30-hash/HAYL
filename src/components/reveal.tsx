"use client";
import { motion } from "framer-motion";
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: .7, ease: [.2, .7, .2, 1] }}>{children}</motion.div>;
}
