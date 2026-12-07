"use client";

// 3D rotating cards adapted from ilkhoeri on Uiverse.io.
import { useEffect, useRef, useState } from "react";
import { LayoutGrid, Play, SquareCode } from "lucide-react";
import { skillIcons } from "./skillIcons";
import styles from "./TechnicalSkills.module.css";

export default function TechnicalSkills({ groups }) {
  const [showAll, setShowAll] = useState(false);
  const section = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.dataset.visible = String(isIntersecting);
      }
    });
    for (const group of section.current.querySelectorAll("[data-skill-group]")) {
      observer.observe(group);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={section} className={`page-width ${styles.section}`} aria-labelledby="skills-title" data-show-all={showAll}>
      <div className={styles.heading}>
        <h2 id="skills-title" className="section-title">Technical skills<span>.</span></h2>
        <button type="button" className={`button-secondary ${styles.control}`} aria-controls="skill-groups"
          onClick={() => setShowAll(value => !value)}>
          {showAll ? <Play size={16} aria-hidden="true" /> : <LayoutGrid size={16} aria-hidden="true" />}
          {showAll ? "Resume rotation" : "Show all skills"}
        </button>
      </div>
      <div id="skill-groups" className={styles.groups}>
        {groups.map(({ title, icon, skills }) => (
          <section key={title} className={styles.group} data-skill-group>
            <h3><span aria-hidden="true">{icon}</span>{title}</h3>
            <div className={styles.stage}>
              <ul className={styles.ring} aria-label={title} style={{
                "--card-step": `${360 / skills.length}deg`,
                "--card-scale": Math.min(1, 8.5 / skills.length),
                "--radius-factor": Math.max(1, .66 / Math.tan(Math.PI / Math.max(5, skills.length))),
                "--duration": `${skills.length * 3.4}s`,
              }}>
                {skills.map(({ name, hot }, index) => {
                  const Logo = skillIcons[name] || SquareCode;
                  return (
                    <li key={name} className={styles.skill} style={{ "--index": index }} data-featured={hot || undefined}>
                      <span className={styles.logo} aria-hidden="true"><Logo /></span>
                      <span className={styles.label}>{name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
