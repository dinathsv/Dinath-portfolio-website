import { BadgeCheck, Trophy } from "lucide-react";
import { config } from "@/config";
import styles from "./Background.module.css";

export default function AwardsAndCertifications() {
  return (
    <div className={styles.section}>
      <div className="page-width">
        <section id="awards" className={styles.awards} aria-label="Awards">
          {config.awards.map((award) => (
            <article key={award.title} className={styles.award}>
              <Trophy className={styles.medal} aria-hidden="true" />
              <div>
                <p className={styles.awardDate}>Award · {award.date}</p>
                <h3>{award.title}</h3>
                <p className={styles.event}>{award.event}</p>
              </div>
            </article>
          ))}
        </section>
        <section id="certifications" className={styles.subsection} aria-labelledby="certifications-title">
          <h3 className={styles.sectionTitle} id="certifications-title">Certifications</h3>
          <ul className={styles.certificates}>
            {config.certifications.map((certificate) => (
              <li key={certificate}><BadgeCheck aria-hidden="true" />{certificate}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
