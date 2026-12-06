import Image from "next/image";
import { CalendarDays, Code2, Gavel, Github, Globe2, Inbox } from "lucide-react";
import styles from "./projects.module.css";

const appIcons = {
  "Complaint BOX – Digital Complaint Management System": Inbox,
  "Student Event Management System": CalendarDays,
  "Online Auction & E-Commerce Shopping System": Gavel,
};

function ProjectCover({ project, featured }) {
  const Icon = appIcons[project.title] || Code2;
  const hasImage = project.image && project.image !== "/logo.jpg";
  const href = project.demo || project.github;
  const Cover = href ? "a" : "div";
  const coverStyle = hasImage ? (project.cover ? styles.artCover : styles.logoCover) : styles.symbolCover;
  return (
    <Cover className={`${styles.cover} ${coverStyle}`} href={href} target={href ? "_blank" : undefined}
      rel={href ? "noopener noreferrer" : undefined} tabIndex={href ? -1 : undefined}
      aria-label={href ? `${project.shortTitle || project.title} — ${project.demo ? "Live site" : "Source code"} (opens in a new tab)` : undefined}>
      {hasImage ? (
        <Image src={project.cover || project.image} alt="" fill
          sizes={featured ? "(min-width: 800px) 49vw, 92vw" : "(min-width: 740px) 43vw, 92vw"} />
      ) : <Icon size={54} strokeWidth={1.3} aria-hidden="true" />}
    </Cover>
  );
}

export function ProjectCard({ project, featured = false }) {
  const Heading = featured ? "h3" : "h2";
  const shortTitle = project.shortTitle || project.title.split(/ [–—] /)[0];
  const links = [
    project.demo && { href: project.demo, label: "Live site", Icon: Globe2 },
    project.github && { href: project.github, label: "Source code", Icon: Github },
  ].filter(Boolean);

  return (
    <article className={featured ? styles.featureCard : styles.card}>
      <ProjectCover project={project} featured={featured} />
      <div className={styles.cardBody}>
        <p className={styles.category}>{project.category || (project.demo ? "Client platform" : "Web application")}</p>
        <Heading className={styles.cardTitle}>{featured ? shortTitle : project.title}</Heading>
        <p className={styles.description}>{featured ? project.summary || project.description : project.description}</p>
        <ul className={styles.technologies} aria-label="Technologies">
          {(featured ? project.technologies.slice(0, 4) : project.technologies).map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <div className={styles.destinations}>
          {links.map(({ href, label, Icon }, index) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer"
              aria-label={`${shortTitle} — ${label} (opens in a new tab)`}
              className={index === 0 ? styles.primaryDestination : undefined}>
              <Icon size={16} aria-hidden="true" />{label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
