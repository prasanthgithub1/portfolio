"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Download, Linkedin, Mail } from "@/components/Icons";
import HeroSystem from "@/components/HeroSystem";
import { profile, roleRotation } from "@/data/portfolio";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((value) => (value + 1) % roleRotation.length), 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero section-shell">
      <div className="hero-copy">
        <div className="availability"><span /> Open to opportunities</div>
        <p className="hero-kicker">Hello, I&apos;m</p>
        <h1>Hari Prasanth <span>A</span></h1>
        <p className="typed-line">Aspiring <strong key={roleRotation[roleIndex]}>{roleRotation[roleIndex]}</strong><span className="cursor">|</span></p>
        <p className="hero-description">{profile.introduction}</p>
        <div className="hero-badges">
          <span>B.E. CSE</span><span>CGPA {profile.cgpa}</span><span>Java Full Stack</span>
        </div>
        <div className="hero-actions">
          <Link className="primary-button" href="/projects">View Projects <ArrowRight className="icon" /></Link>
          <a className="secondary-button" href={profile.resume} download>Download Resume <Download className="icon" /></a>
        </div>
        <div className="hero-socials">
          <a href={`mailto:${profile.email}`}><Mail className="icon" /> Email</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin className="icon" /> LinkedIn</a>
        </div>
      </div>
      <HeroSystem />
    </section>
  );
}
