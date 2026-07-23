import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Linkedin, Mail, MapPin, Phone } from "@/components/Icons";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = { title: "Contact", description: "Contact Hari Prasanth for Java, Spring Boot, React, full-stack development, graduate, and internship opportunities." };

export default function ContactPage() {
  return (
    <div className="page-shell section-shell">
      <header className="page-hero"><p className="eyebrow">Contact</p><h1>Let's discuss an opportunity, project, or collaboration.</h1><p>I am open to Java Developer, Spring Boot Developer, React Developer, Full Stack Developer, Graduate Engineer Trainee, and internship opportunities.</p></header>
      <section className="contact-grid page-contact"><div className="contact-info"><h2>Start a conversation</h2><p>Send a message using the form, or reach me directly through email, phone, or LinkedIn.</p><a href={`mailto:${profile.email}`}><span><Mail className="icon" /></span><div><small>Email</small><strong>{profile.email}</strong></div></a><a href={`tel:${profile.phoneHref}`}><span><Phone className="icon" /></span><div><small>Phone</small><strong>{profile.phone}</strong></div></a><div className="contact-line"><span><MapPin className="icon" /></span><div><small>Location</small><strong>{profile.location}</strong></div></div><a href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin className="icon" /></span><div><small>LinkedIn</small><strong>View profile</strong></div></a></div><ContactForm /></section>
    </div>
  );
}
