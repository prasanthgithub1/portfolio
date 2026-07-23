import Link from "next/link";
import { Github, Linkedin, Mail } from "@/components/Icons";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-shell footer-inner">
        <div>
          <Link href="/" className="footer-brand">Hari Prasanth</Link>
          <p>Java Full Stack Developer focused on secure, scalable, and user-friendly applications.</p>
        </div>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/experience">Experience</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-socials">
          <a href={`mailto:${profile.email}`} aria-label="Email Hari"><Mail className="icon" /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="Hari on LinkedIn"><Linkedin className="icon" /></a>
          {profile.github ? <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Hari on GitHub"><Github className="icon" /></a> : null}
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} Hari Prasanth. Built with Next.js and TypeScript.</p>
      </div>
    </footer>
  );
}
