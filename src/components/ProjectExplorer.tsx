"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

const filters = ["All", "Java", "Frontend", "AI / Vision", "IoT"];

export default function ProjectExplorer() {
  const [active, setActive] = useState("All");
  const filtered = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((project) => {
      const haystack = `${project.category} ${project.technologies.join(" ")}`.toLowerCase();
      if (active === "Java") return haystack.includes("java") || haystack.includes("spring");
      if (active === "Frontend") return haystack.includes("react") || haystack.includes("frontend");
      if (active === "AI / Vision") return haystack.includes("nlp") || haystack.includes("vision") || haystack.includes("opencv") || haystack.includes("ai");
      return haystack.includes("iot") || haystack.includes("esp8266");
    });
  }, [active]);

  return (
    <>
      <div className="project-filters" role="tablist" aria-label="Project filters">
        {filters.map((filter) => <button key={filter} type="button" className={active === filter ? "active" : ""} onClick={() => setActive(filter)}>{filter}</button>)}
      </div>
      <div className="project-grid explorer-grid">
        {filtered.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
      </div>
    </>
  );
}
