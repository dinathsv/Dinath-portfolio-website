import Link from "next/link";
import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { config } from "@/config";
import Portrait from "./Portrait";
import styles from "./Hero.module.css";

export default function HeroSection() {
  const facts = [
    { value: config.projects.length, label: "Portfolio projects", href: "/projects" },
    { value: config.projects.filter(project => project.demo).length, label: "Live client platforms", href: "/projects?filter=live" },
    { value: config.articles.length, label: "Published articles", href: "#articles" },
  ];

  return (
    <section className={styles.section} aria-labelledby="hero-title">
      <div className="page-width">
        <div className={styles.hero}>
          <div className={styles.intro}>
            <p className="eyebrow"><span className="red-rule" /> Software engineering undergraduate</p>
            <h1 id="hero-title" className={styles.name}>Sivaranjan<br />Dinath<span>.</span></h1>
            <p className={styles.role}>Backend developer</p>
            <p className={styles.bio}>I build Java and Python APIs for flood forecasting and supply chain operations. I also develop and support web platforms for local businesses.</p>
            <div className={styles.actions}>
              <a className="button-primary" href="#work">Explore my work <ArrowDown size={17} /></a>
              <a className="button-secondary" href="/Dinath_Sivaranjan_CV.pdf" download><ArrowDownToLine size={16} /> Download CV</a>
            </div>
            <div className={styles.socials}>
              <a href={`https://github.com/${config.social.github}`} aria-label="Dinath on GitHub"><Github /></a>
              <a href={config.social.linkedin} aria-label="Dinath on LinkedIn"><Linkedin /></a>
              <span className={styles.availability}>Open to a one-year internship from Jan 2027</span>
            </div>
          </div>
          <Portrait />
        </div>
        <ul className={styles.facts} aria-label="Portfolio at a glance">
          {facts.map(({ value, label, href }) => (
            <li key={label}>
              <Link href={href}>
                <strong>{String(value).padStart(2, "0")}</strong>
                <span>{label}</span><ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
