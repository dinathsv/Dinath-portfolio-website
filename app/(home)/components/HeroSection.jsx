import { ArrowDownRight, Download, Github, Linkedin } from "lucide-react";
import { config } from "@/config";
import Portrait from "./Portrait";
import styles from "./Hero.module.css";

export default function HeroSection() {
  return (
    <section id="overview" className={styles.section} aria-labelledby="hero-title" tabIndex={-1}>
      <div className={`page-width ${styles.hero}`}>
        <div className={styles.intro}>
          <p className={styles.availability}><span aria-hidden="true" />Open to a one-year internship · Jan 2027</p>
          <h1 id="hero-title" className={styles.name}>Sivaranjan <span>Dinath.</span></h1>
          <p className={styles.role}>Backend-focused software engineering</p>
          <p className={styles.bio}>
            I build APIs in Java and Python, from flood-risk forecasting to Kafka-backed supply chain services.
            I’ve also deployed and supported three live client platforms.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#work">Explore my work <ArrowDownRight size={18} aria-hidden="true" /></a>
            <a className={styles.download} href="/Dinath_Sivaranjan_CV.pdf" download>
              <Download size={17} aria-hidden="true" /> Download CV
            </a>
          </div>
          <div className={styles.socials}>
            <a href={`https://github.com/${config.social.github}`}><Github size={17} aria-hidden="true" /> GitHub</a>
            <a href={config.social.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}
