import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-card accent-${project.accent}`}>
      <div className="project-visual" aria-hidden="true">
        <span className="project-orb" />
        <div className="project-console"><span /> <span /> <span /><p>{project.slug.replaceAll("-", "_")}.app</p></div>
        <div className="project-scanline" />
      </div>
      <div className="project-body">
        <div className="project-top"><span className="project-number">{String(index + 1).padStart(2, "0")}</span><span className="project-metric">{project.status}</span></div>
        <p className="project-category">{project.category}</p>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <div className="tag-list">{project.technologies.slice(0, 6).map((tech) => <span key={tech}>{tech}</span>)}</div>
        <div className="project-actions">
          <Link href={`/projects/${project.slug}`}>Case Study <ArrowRight className="icon" /></Link>
          {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">Live <ArrowUpRight className="icon" /></a> : <span className="muted-action">Live link pending</span>}
        </div>
      </div>
    </article>
  );
}
