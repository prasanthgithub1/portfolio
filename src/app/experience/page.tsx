import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/Icons";
import { experiences } from "@/data/portfolio";

export const metadata: Metadata = { title: "Experience", description: "Internship experience across frontend development, business analysis, IoT, data analytics, AI, and machine learning." };

export default function ExperiencePage() {
  return (
    <div className="page-shell section-shell">
      <header className="page-hero"><p className="eyebrow">Experience</p><h1>Learning by working across different technology environments.</h1><p>My internships have helped me understand how software, data, business requirements, and connected devices come together in real projects.</p></header>
      <div className="experience-list">{experiences.map((experience, index) => <article key={experience.role + experience.company}><div className="experience-number">{String(index + 1).padStart(2, "0")}</div><div><p className="timeline-label">{experience.type}</p><h2>{experience.role}</h2><h3>{experience.company}{experience.location ? ` · ${experience.location}` : ""}</h3><p>{experience.description}</p><div className="experience-skills">{experience.skills.map((skill) => <span key={skill}><Check className="icon" />{skill}</span>)}</div></div></article>)}</div>
      <div className="page-bottom-cta"><h2>Interested in the work I have built?</h2><Link href="/projects" className="primary-button">View Project Portfolio <ArrowRight className="icon" /></Link></div>
    </div>
  );
}
