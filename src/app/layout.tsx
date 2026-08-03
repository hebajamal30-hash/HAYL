import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://hayl.example"),
  title: { default: "HAYL Creative House | Media Production in Amman", template: "%s | HAYL Creative House" },
  description: "HAYL Creative House is an Amman-based creative production studio specializing in cinematic content, commercials, social media production, branding, campaigns, and visual storytelling.",
  openGraph: { title: "HAYL Creative House", description: "Stories with purpose. Visuals with impact.", type: "website", locale: "en_US" },
  robots: { index: true, follow: true },
  icons: { icon: "/brand/HAYL-logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" dir="ltr"><body><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main">{children}</main><Footer /></body></html>;
}
