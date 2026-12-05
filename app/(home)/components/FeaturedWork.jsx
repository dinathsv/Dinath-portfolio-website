import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { config } from "@/config";
import { ProjectCard } from "../../(projects)/projects/components/ProjectCard";
import styles from "../../(projects)/projects/components/projects.module.css";

export default function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="selected-work-title" tabIndex={-1} className={styles.featured}>
      <div className="page-width">
        <div className={styles.featuredHeading}>
          <h2 id="selected-work-title" className={styles.heading}>Selected work<span>.</span></h2>
          <Link href="/projects" className="text-link">All {config.projects.length} projects <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className={styles.featuredGrid}>
          {config.projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.title} project={project} featured />
          ))}
        </div>
      </div>
    </section>
  );
}
