import Link from "next/link";
import ArchitectureFlow from "@/components/ArchitectureFlow";
import ContactForm from "@/components/ContactForm";
import { ArrowRight, Linkedin, Mail, MapPin, Phone } from "@/components/Icons";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SkillsUniverse from "@/components/SkillsUniverse";
import { achievements, certifications, currentlyLearning, education, experiences, profile, projects } from "@/data/portfolio";

export default function HomeSections() {
  const featured = projects.filter((project) => project.featured);
  return (
    <>
      <section className="section-shell section-space" id="about">
        <SectionHeading eyebrow="About me" title="Driven by curiosity. Built through practice." />
        <div className="about-grid">
          <Reveal className="about-copy">{profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<Link href="/about" className="text-link">Read my full profile <ArrowRight className="icon" /></Link></Reveal>
          <Reveal className="about-cards">
            <article><span>Location</span><strong>Theni, Tamil Nadu</strong></article>
            <article><span>Degree</span><strong>B.E. Computer Science</strong></article>
            <article><span>Specialization</span><strong>Java Full Stack</strong></article>
            <article><span>Status</span><strong>Open to Opportunities</strong></article>
          </Reveal>
        </div>
      </section>

      <section className="section-shell section-space" id="skills">
        <SectionHeading eyebrow="Technical toolkit" title="Skills that power my projects" copy="A practical technology stack covering backend, frontend, databases, cloud, AI, and software engineering fundamentals." />
        <SkillsUniverse />
      </section>

      <section className="section-shell section-space" id="experience">
        <SectionHeading eyebrow="Experience" title="Learning through real environments" copy="Internship exposure across frontend development, business analysis, IoT, data analytics, artificial intelligence, and machine learning." />
        <div className="timeline">
          {experiences.map((experience, index) => (
            <Reveal className="timeline-item" key={`${experience.role}-${experience.company}`}>
              <div className="timeline-index">{String(index + 1).padStart(2, "0")}</div>
              <div><p className="timeline-label">{experience.type}</p><h3>{experience.role}</h3><h4>{experience.company}{experience.location ? ` · ${experience.location}` : ""}</h4><p>{experience.description}</p><div className="tag-list">{experience.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>
            </Reveal>
          ))}
        </div>
        <div className="section-cta"><Link href="/experience" className="secondary-button">View Experience Details <ArrowRight className="icon" /></Link></div>
      </section>

      <section className="section-shell section-space" id="projects">
        <SectionHeading eyebrow="Selected work" title="Featured projects" copy="Applications demonstrating backend engineering, full-stack integration, AI-assisted processing, and responsive frontend development." />
        <div className="project-grid">{featured.map((project, index) => <Reveal key={project.slug}><ProjectCard project={project} index={index} /></Reveal>)}</div>
        <div className="section-cta"><Link href="/projects" className="primary-button">Explore All Projects <ArrowRight className="icon" /></Link></div>
      </section>

      <section className="section-shell section-space">
        <SectionHeading eyebrow="How I build" title="A clear development workflow" copy="I approach projects as complete systems—not just isolated screens or endpoints." />
        <ArchitectureFlow />
      </section>

      <section className="section-shell section-space" id="education">
        <SectionHeading eyebrow="Education & growth" title="Academic foundation" />
        <div className="education-layout">
          <Reveal className="education-card featured"><p className="year">{education[0].period}</p><h3>{education[0].qualification}</h3><h4>{education[0].institution}</h4><div className="cgpa"><strong>{profile.cgpa}</strong><span>CGPA</span></div><p>{education[0].description}</p></Reveal>
          <div className="education-stack">{education.slice(1).map((item) => <Reveal className="education-card" key={item.qualification}><p className="year">{item.period}</p><h3>{item.qualification}</h3><h4>{item.institution}</h4><strong>{item.result}</strong></Reveal>)}</div>
        </div>
        <Reveal className="certifications"><div className="mini-project-heading"><p className="eyebrow">Certifications</p><h3>Continuous learning</h3></div><div className="cert-grid">{certifications.map((certificate) => <span key={certificate}>{certificate}</span>)}</div></Reveal>
      </section>

      <section className="section-shell section-space" id="achievements">
        <SectionHeading eyebrow="Recognition" title="Achievements and milestones" />
        <div className="achievement-grid">{achievements.map((achievement, index) => <Reveal className="achievement-card" key={achievement.title + achievement.value}><span className="achievement-count">{String(index + 1).padStart(2, "0")}</span><strong>{achievement.value}</strong><h3>{achievement.title}</h3><p>{achievement.description}</p></Reveal>)}</div>
      </section>

      <Reveal className="section-shell learning-banner"><div><p className="eyebrow">Currently learning</p><h2>Growing beyond the classroom</h2><p>I believe continuous learning is essential in software development. I am strengthening my Java Full Stack and Cloud skills through structured training and hands-on projects.</p></div><div className="learning-cloud">{currentlyLearning.map((item) => <span key={item}>{item}</span>)}</div></Reveal>

      <section className="section-shell section-space" id="contact">
        <SectionHeading eyebrow="Contact" title="Let's build something together" copy="I am open to Java Developer, Spring Boot Developer, React Developer, Full Stack Developer, Graduate Engineer Trainee, and internship opportunities." />
        <div className="contact-grid">
          <Reveal className="contact-info"><h3>Start a conversation</h3><p>Reach out for job opportunities, internships, collaborations, technical projects, or professional networking.</p><a href={`mailto:${profile.email}`}><span><Mail className="icon" /></span><div><small>Email</small><strong>{profile.email}</strong></div></a><a href={`tel:${profile.phoneHref}`}><span><Phone className="icon" /></span><div><small>Phone</small><strong>{profile.phone}</strong></div></a><div className="contact-line"><span><MapPin className="icon" /></span><div><small>Location</small><strong>{profile.location}</strong></div></div><a href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin className="icon" /></span><div><small>LinkedIn</small><strong>Connect with me</strong></div></a></Reveal>
          <Reveal><ContactForm /></Reveal>
        </div>
      </section>
    </>
  );
}
