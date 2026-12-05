"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navigation = [
  { label: "Home", id: "overview" },
  { label: "Work", id: "work" },
  { label: "Stack", id: "tech-stack" },
  { label: "Writing", id: "articles" },
  { label: "About", id: "about" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState("overview");
  const menuButton = useRef(null);
  const header = useRef(null);
  const nav = useRef(null);

  useEffect(() => {
    if (!isHome) return;
    const sections = navigation.map(({ id }) => document.getElementById(id)).filter(Boolean);
    let observer;

    function observeSections() {
      observer?.disconnect();
      const marker = Math.min(
        window.innerHeight - 1,
        Math.max(header.current.offsetHeight + 12, Math.round(window.innerHeight * .29)),
      );
      observer = new IntersectionObserver((entries) => {
        const current = entries.findLast((entry) => entry.isIntersecting);
        if (current) setSection(current.target.id);
      }, { rootMargin: `-${marker}px 0px -${window.innerHeight - marker - 1}px 0px` });
      sections.forEach((element) => observer.observe(element));
    }

    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    nav.current?.querySelector("a")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeIfOutside = (event) => {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    };
    const mobile = window.matchMedia("(max-width: 800px)");
    const closeOnDesktop = (event) => {
      if (!event.matches) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    mobile.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
      mobile.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header" ref={header}>
      <div className="page-width header-inner">
        <Link href="/" className="wordmark" aria-label="Sivaranjan Dinath, home" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">SD</span>
          Dinath
        </Link>
        <nav ref={nav} className={`top-nav${menuOpen ? " is-open" : ""}`} id="primary-navigation" aria-label="Primary">
          {navigation.map(({ id, label }) => {
            if (isHome) {
              return <a key={id} href={`#${id}`} aria-current={section === id ? "location" : undefined} onClick={closeMenu}>{label}</a>;
            }
            const isArchive = id === "work" && pathname === "/projects";
            return <Link key={id} href={isArchive ? "/projects" : `/#${id}`} aria-current={isArchive ? "page" : undefined} onClick={closeMenu}>{label}</Link>;
          })}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/contact" className="contact-link" aria-current={pathname === "/contact" ? "page" : undefined} onClick={closeMenu}>
            Contact <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <button
            className="menu-trigger" ref={menuButton} type="button"
            aria-expanded={menuOpen} aria-controls="primary-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen(value => !value)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
