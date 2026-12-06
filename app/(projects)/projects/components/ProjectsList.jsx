import Link from "next/link";
import { ProjectCard } from "./ProjectCard";
import styles from "./projects.module.css";

const filters = [
  { key: "all", label: "All projects", field: null },
  { key: "live", label: "Live sites", field: "demo" },
  { key: "source", label: "Source code", field: "github" },
];

export function ProjectsList({ projects, filter }) {
  const active = filters.find(item => item.key === filter) || filters[0];
  const visibleProjects = projects.filter(project => !active.field || project[active.field]);

  return (
    <>
      <nav className={styles.filters} aria-label="Filter projects">
        {filters.map(({ key, label }) => (
          <Link key={key} href={key === "all" ? "/projects" : `/projects?filter=${key}`}
            scroll={false} aria-current={active.key === key ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <p className="sr-only" role="status">{visibleProjects.length} projects</p>
      <div id="project-list" className={styles.archiveGrid}>
        {visibleProjects.map(project => <ProjectCard key={project.title} project={project} />)}
      </div>
    </>
  );
}
