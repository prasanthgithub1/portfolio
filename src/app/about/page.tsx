import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/Icons";
import SectionHeading from "@/components/SectionHeading";
import SkillsUniverse from "@/components/SkillsUniverse";
import { certifications, currentlyLearning, profile } from "@/data/portfolio";

export const metadata: Metadata = { title: "About", description: "Learn about Hari Prasanth's education, focus areas, technical skills, and continuous learning journey." };

export default function AboutPage() {
  return (
    <div className="page-shell section-shell">
      <header className="page-hero"><p className="eyebrow">About Hari</p><h1>Building a strong foundation for modern software engineering.</h1><p>{profile.introduction}</p></header>
      <section className="detail-grid"><div className="long-copy">{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p>I am currently upskilling in Java Full Stack Development and Cloud Computing at Xplore IT Corp., with a focus on turning technical fundamentals into production-minded projects.</p></div><aside className="profile-panel"><span className="profile-monogram">HP</span><dl><div><dt>Degree</dt><dd>{profile.degree}</dd></div><div><dt>College</dt><dd>{profile.college}</dd></div><div><dt>CGPA</dt><dd>{profile.cgpa}</dd></div><div><dt>Location</dt><dd>{profile.location}</dd></div></dl><a className="primary-button" href={profile.resume} download>Download Resume <ArrowRight className="icon" /></a></aside></section>
      <section className="section-space compact-section"><SectionHeading eyebrow="Technical toolkit" title="What I work with" /><SkillsUniverse /></section>
      <section className="split-section"><div><p className="eyebrow">Certifications</p><h2>Structured learning</h2><div className="check-list">{certifications.map((item) => <p key={item}><Check className="icon" />{item}</p>)}</div></div><div><p className="eyebrow">Current roadmap</p><h2>Skills in progress</h2><div className="check-list">{currentlyLearning.map((item) => <p key={item}><Check className="icon" />{item}</p>)}</div></div></section>
      <div className="page-bottom-cta"><h2>See how these skills come together.</h2><Link href="/projects" className="primary-button">Explore Projects <ArrowRight className="icon" /></Link></div>
    </div>
  );
}
