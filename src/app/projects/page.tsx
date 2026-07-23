import type { Metadata } from "next";
import ProjectExplorer from "@/components/ProjectExplorer";

export const metadata: Metadata = { title: "Projects", description: "Explore Hari Prasanth's Java, Spring Boot, React.js, AI, computer vision, and IoT projects." };

export default function ProjectsPage() {
  return (
    <div className="page-shell section-shell">
      <header className="page-hero"><p className="eyebrow">Project portfolio</p><h1>Applications built to connect ideas, users, APIs, and data.</h1><p>These projects demonstrate full-stack development, backend API design, frontend engineering, AI-assisted processing, computer vision, and IoT experimentation.</p></header>
      <ProjectExplorer />
    </div>
  );
}
