"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, BookOpen, Folder, House, UserRound } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navigation.module.css";

const navigation = [
  { label: "Overview", mobileLabel: "Home", id: "top", Icon: House },
  { label: "Work", id: "work", Icon: Folder },
  { label: "Articles", id: "articles", Icon: BookOpen },
  { label: "About", id: "about", Icon: UserRound },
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

  return (
    <header className="site-header" ref={header}>
      <div className="page-width header-inner">
        <Link href="/" className="wordmark" aria-label="Sivaranjan Dinath, home">
          <Image src="/icon.png" className="brand-icon" width={40} height={40} alt="" unoptimized />
          <span><span className="wordmark-first">Sivaranjan </span>Dinath</span>
        </Link>
        <nav className={styles.menu} aria-label="Primary">
          {navigation.map(({ id, label, mobileLabel, Icon }) => {
            const archive = id === "work" && pathname === "/projects";
            return (
              <Link key={id} href={archive ? "/projects" : `/#${id}`}
                aria-current={archive ? "page" : pathname === "/" && section === id ? "location" : undefined}>
                <Icon aria-hidden="true" />
                {mobileLabel ? (
                  <>
                    <span className="hidden min-[821px]:inline">{label}</span>
                    <span className="min-[821px]:hidden">{mobileLabel}</span>
                  </>
                ) : <span>{label}</span>}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link href="/contact" className="contact-link" aria-current={pathname === "/contact" ? "page" : undefined}>
            Contact <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
