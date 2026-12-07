import { SquareCode } from "lucide-react";
import { skillIcons } from "./skillIcons";
import styles from "./TechnicalSkills.module.css";

export default function TechnicalSkills({ groups }) {
  return (
    <section id="skills" className={`page-width ${styles.section}`} aria-labelledby="skills-title">
      <h2 id="skills-title" className="section-title">Technical skills<span>.</span></h2>

      <div className={styles.groups}>
        {groups.map(({ title, skills }) => (
          <section key={title} className={styles.group}>
            <h3>{title}</h3>
            <ul className={styles.list} role="list">
              {skills.map(({ name, hot }) => {
                const Icon = skillIcons[name] || SquareCode;
                return (
                  <li key={name} className={styles.skill} data-featured={hot || undefined}>
                    <Icon aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
