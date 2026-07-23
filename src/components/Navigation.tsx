"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Close, Download, Menu } from "@/components/Icons";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/portfolio";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="Hari Prasanth home">
        <span className="brand-mark">HP</span>
        <span className="brand-name">Hari Prasanth</span>
      </Link>

      <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Primary navigation">
        {links.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link key={link.href} href={link.href} className={active ? "active" : ""} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="nav-actions">
        <ThemeToggle />
        <a className="resume-button" href={profile.resume} download>
          Resume <Download className="icon" />
        </a>
        <button className="menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <Close className="icon" /> : <Menu className="icon" />}
        </button>
      </div>
    </header>
  );
}
