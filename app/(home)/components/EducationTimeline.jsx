"use client";

import { useEffect, useRef } from "react";
import { GraduationCap } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import styles from "./EducationTimeline.module.css";

export default function EducationTimeline({ courses }) {
  const track = useRef(null);
  const progress = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(progress.current, {
        scaleY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: track.current,
          start: "top 75%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section id="education" className={styles.section} aria-labelledby="education-title">
      <div className={styles.heading}>
        <h3 id="education-title"><GraduationCap aria-hidden="true" /> Education</h3>
      </div>
      <div ref={track} className={styles.timeline}>
        <div className={styles.rail} aria-hidden="true"><span ref={progress} /></div>
        <ol className={styles.track}>
          {courses.map(({ degree, institution, period, grade, status, description }) => (
            <li key={degree} className={styles.stop}>
              <p className={styles.period}>{period.replace(" - ", " – ")}</p>
              <div className={styles.course}>
                <h4>{degree}</h4>
                <p className={styles.institution}>{institution} · {grade ?? status}</p>
                <p className={styles.description}>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
