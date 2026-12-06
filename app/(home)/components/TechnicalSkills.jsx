"use client";

// 3D rotating cards adapted from ilkhoeri on Uiverse.io.
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import styles from "./TechnicalSkills.module.css";

export default function TechnicalSkills({ groups }) {
  const [paused, setPaused] = useState(false);
  const section = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.dataset.visible = String(isIntersecting);
      }
    });
    for (const group of section.current.querySelectorAll("[data-direction]")) {
      observer.observe(group);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={section} className={styles.section} aria-labelledby="skills-title" data-paused={paused}>
      <div className={styles.heading}>
        <h3 id="skills-title" className="section-title">Technical skills<span>.</span></h3>
        <button type="button" className={`button-secondary ${styles.control}`} onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          {paused ? "Resume rotation" : "Show all skills"}
        </button>
      </div>
      <div className={styles.groups}>
        {groups.map(({ title, icon, skills }, index) => (
          <section key={title} className={styles.group} data-direction={index % 2 === 0 ? "left" : "right"}>
            <h4>{title}</h4>
            <div className={styles.stage}>
              <ul className={styles.ring} aria-label={title} style={{
                "--quantity": skills.length,
                "--card-scale": Math.min(1, 8.5 / skills.length),
                "--radius-factor": Math.max(.85, .58 / Math.tan(Math.PI / skills.length)),
              }}>
                {skills.map(({ name, hot }, skillIndex) => (
                  <li key={name} className={styles.skill} style={{ "--index": skillIndex }} data-featured={hot || undefined}>
                    <span aria-hidden="true" className={styles.icon}>{icon}</span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
