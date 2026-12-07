"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "../../(projects)/projects/components/ProjectCard";
import styles from "../../(projects)/projects/components/projects.module.css";

export default function FeaturedWork({ projects, total }) {
  const [selected, setSelected] = useState(0);

  function navigateTabs(event, index) {
    const last = projects.length - 1;
    const target = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setSelected(target);
    event.currentTarget.parentElement.children[target].focus();
  }

  return (
    <section id="work" aria-labelledby="selected-work-title" className={styles.featured}>
      <div className="page-width">
        <div className={styles.featuredHeading}>
          <div>
            <h2 id="selected-work-title" className="section-title">Projects<span>.</span></h2>
            <p className={styles.subtitle}>Things I&apos;ve built</p>
          </div>
          <Link href="/projects" className={styles.archiveLink}>All {total} projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div role="tablist" aria-label="Featured projects" className={styles.tabs}>
          {projects.map((project, index) => (
            <button key={project.title} type="button" id={`work-tab-${index}`} role="tab"
              aria-controls={`work-panel-${index}`} aria-selected={index === selected}
              tabIndex={index === selected ? 0 : -1} onClick={() => setSelected(index)}
              onKeyDown={(event) => navigateTabs(event, index)}>
              {project.shortTitle}
            </button>
          ))}
        </div>
        {projects.map((project, index) => (
          <div key={project.title} id={`work-panel-${index}`} role="tabpanel" tabIndex={0}
            aria-labelledby={`work-tab-${index}`} hidden={index !== selected}>
            <ProjectCard project={project} featured />
          </div>
        ))}
      </div>
    </section>
  );
}
