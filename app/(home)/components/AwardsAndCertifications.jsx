import { BadgeCheck, Trophy } from "lucide-react";
import { config } from "@/config";
import styles from "./Background.module.css";

export default function AwardsAndCertifications() {
  return (
    <section className={styles.section} aria-labelledby="achievements-title">
      <div className="page-width">
        <h2 className="section-title" id="achievements-title">
          Certifications and Achievements
        </h2>
        <div className={styles.credentials}>
          <ul
            id="certifications"
            className={styles.certificates}
            aria-label="Certifications"
          >
            {config.certifications.map((certificate) => (
              <li key={certificate}>
                <BadgeCheck aria-hidden="true" />
                {certificate}
              </li>
            ))}
          </ul>
          <div id="awards" className={styles.awards}>
            {config.awards.map((award) => (
              <article key={award.title} className={styles.award}>
                <div className={styles.awardHeader}>
                  <span className={styles.medal}>
                    <Trophy aria-hidden="true" />
                  </span>
                  <p className={styles.awardDate}>Award · {award.date}</p>
                </div>
                <h3>{award.title}</h3>
                <p className={styles.event}>{award.event}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
