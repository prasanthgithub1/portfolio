import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "@/components/Icons";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary } : { title: "Project Not Found" };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 2);

  return (
    <div className="page-shell section-shell project-detail">
      <header className="project-detail-hero"><div><p className="eyebrow">{project.category}</p><h1>{project.title}</h1><p>{project.summary}</p><div className="hero-badges">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div><div className={`project-detail-art accent-${project.accent}`}><span>{project.status}</span><strong>{project.slug.replaceAll("-", "_")}</strong><div /></div></header>
      <section className="project-detail-grid"><div><p className="eyebrow">Project overview</p><h2>Purpose and implementation</h2><p>{project.description}</p><div className="project-detail-actions">{project.liveUrl ? <a className="primary-button" href={project.liveUrl} target="_blank" rel="noreferrer">Open Live Project <ArrowUpRight className="icon" /></a> : <span className="disabled-button">Live URL not provided</span>}{project.sourceUrl ? <a className="secondary-button" href={project.sourceUrl} target="_blank" rel="noreferrer">View Source <ArrowUpRight className="icon" /></a> : <span className="disabled-button">GitHub URL not provided</span>}</div></div><aside><p className="eyebrow">Key highlights</p>{project.highlights.map((highlight) => <p className="highlight-item" key={highlight}><Check className="icon" />{highlight}</p>)}</aside></section>
      <section className="related-projects"><div className="related-header"><div><p className="eyebrow">Continue exploring</p><h2>Related projects</h2></div><Link className="text-link" href="/projects">All projects <ArrowRight className="icon" /></Link></div><div className="project-grid">{related.map((item, index) => <ProjectCard key={item.slug} project={item} index={index} />)}</div></section>
    </div>
  );
}
