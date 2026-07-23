import type { Metadata } from "next";
import type { ReactNode } from "react";
import AppLoader from "@/components/AppLoader";
import CursorGlow from "@/components/CursorGlow";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import PageTransition from "@/components/PageTransition";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Hari Prasanth | Java Full Stack Developer", template: "%s | Hari Prasanth" },
  description: "Aspiring Java Full Stack Developer skilled in Java, Spring Boot, React.js, REST APIs, MySQL, MongoDB, AWS, and full-stack application development.",
  keywords: ["Hari Prasanth", "Java Developer", "Java Full Stack Developer", "Spring Boot Developer", "React Developer", "Software Developer", "Computer Science Engineering Student"],
  authors: [{ name: profile.name }],
  openGraph: { title: "Hari Prasanth | Java Full Stack Developer", description: "Explore the projects, skills, internships, and achievements of Hari Prasanth A.", type: "website", url: siteUrl, images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Hari Prasanth Java Full Stack Developer Portfolio" }] },
  twitter: { card: "summary_large_image", title: "Hari Prasanth | Java Full Stack Developer", description: "Java Full Stack portfolio featuring Spring Boot, React.js, REST APIs, and database projects.", images: ["/og-image.svg"] },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppLoader />
        <div className="site-grid" aria-hidden="true" />
        <CursorGlow />
        <Navigation />
        <PageTransition><main>{children}</main></PageTransition>
        <Footer />
      </body>
    </html>
  );
}
