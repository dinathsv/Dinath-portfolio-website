"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BookOpen, Folder, House, UserRound } from "lucide-react";
import MobileDrawer from "./MobileDrawer";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navigation.module.css";

const navigation = [
  { label: "Overview", mobileLabel: "Home", id: "top", Icon: House },
  { label: "About", id: "about", Icon: UserRound },
  { label: "Projects", id: "work", Icon: Folder },
  { label: "Articles", id: "articles", Icon: BookOpen },
];

export default function Header() {
  const pathname = usePathname();
  const [section, setSection] = useState("top");
  const header = useRef(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const updateSection = () => {
      const offset = header.current.offsetHeight + window.innerHeight * 0.25;
      const current = navigation.findLast(({ id }) =>
        document.getElementById(id)?.getBoundingClientRect().top <= offset
      );
      setSection(current?.id || "top");
    };
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [pathname]);

  const links = navigation.map(item => {
    const archive = item.id === "work" && pathname === "/projects";
    return {
      ...item,
      href: archive ? "/projects" : `/#${item.id}`,
      current: archive ? "page" : pathname === "/" && section === item.id ? "location" : undefined,
    };
  });
  return (
    <header className="site-header" ref={header}>
      <div className="page-width header-inner">
        <Link href="/" className="wordmark" aria-label="Sivaranjan Dinath, home">
          <Image src="/icon.png" className="brand-icon" width={40} height={40} alt="" unoptimized />
          <span><span className="wordmark-first">Sivaranjan </span>Dinath</span>
        </Link>
        <nav className={styles.menu} aria-label="Primary">
          {links.map(({ id, href, label, current, Icon }) => (
            <Link key={id} href={href} aria-current={current}>
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/contact" className="contact-link" aria-current={pathname === "/contact" ? "page" : undefined}>
            Contact <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <MobileDrawer navigation={links} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
