"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, GraduationCap } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import styles from "./EducationTimeline.module.css";

export default function EducationTimeline({ courses }) {
  const section = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const region = section.current;
      const frame = viewport.current;
      const timeline = track.current;
      region.dataset.animated = "true";

      const distance = () => Math.max(0, timeline.scrollWidth - frame.clientWidth);
      const headerOffset = () => getComputedStyle(document.documentElement).scrollPaddingTop;
      gsap.to(timeline, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: region,
          start: () => `top ${headerOffset()}`,
          end: () => `+=${Math.max(1, distance())}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      return () => delete region.dataset.animated;
    });

    return () => media.revert();
  }, []);

  return (
    <section id="education" ref={section} className={styles.section} aria-labelledby="education-title">
      <div className={styles.heading}>
        <h3 id="education-title"><GraduationCap aria-hidden="true" /> Education</h3>
        <ArrowRight className={styles.hint} aria-hidden="true" />
      </div>
      <div ref={viewport} className={styles.viewport}>
        <ol ref={track} className={styles.track}>
          {courses.map(({ degree, institution, period, grade, status, description }, index) => (
            <li key={degree} className={styles.stop}>
              {index > 0 && (
                <svg className={styles.connector} width="120" height="52" viewBox="0 0 120 52" fill="none" aria-hidden="true">
                  <path d="M1 40C34 40 30 10 59 10S87 40 110 40m0 0-8-8m8 8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <div className={styles.course}>
                <p className={styles.period}>{period.replace(" - ", " – ")}</p>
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
