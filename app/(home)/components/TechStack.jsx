import { ArrowDownRight } from "lucide-react";
import { skillIcons } from "./skillIcons";
import styles from "./TechStack.module.css";

const groups = [
  {
    position: "north",
    title: "Languages",
    tools: ["Java", "Python", "Go", "Ballerina", "JavaScript", "SQL"],
  },
  {
    position: "northwest",
    title: "Backend & APIs",
    tools: ["Spring Boot", "FastAPI", "Laravel", "Django", "REST APIs", "Apache Kafka"],
  },
  {
    position: "northeast",
    title: "Frontend & Mobile",
    tools: ["React", "Next.js", "React Native", "Tailwind CSS"],
  },
  {
    position: "southwest",
    title: "DevOps & Operations",
    tools: ["Docker", "Kubernetes", "Docker Compose", "Git & GitHub", "Linux", "Pytest"],
  },
  {
    position: "southeast",
    title: "AI & Machine Learning",
    tools: ["Scikit-Learn", "Google Vertex AI / Gemini", "LangChain", "RAG"],
  },
  {
    position: "south",
    title: "Databases",
    tools: ["PostgreSQL (PostGIS)", "MySQL", "Redis", "MariaDB", "SQLite", "Supabase"],
  },
];

const toolLabels = {
  "Google Vertex AI / Gemini": "Vertex AI / Gemini",
  "PostgreSQL (PostGIS)": "PostgreSQL",
};

const traces = [
  { path: "M500 120 V400", junctions: [[500, 277]], highlight: "M500 251 V268" },
  { path: "M265 240 H324 L432 348 V400 H500", junctions: [[324, 240], [432, 348]], highlight: "M339 255 L354 270" },
  { path: "M735 240 H676 L568 348 V400 H500", junctions: [[676, 240], [568, 348]], highlight: "M662 254 L648 268" },
  { path: "M265 560 H324 L432 452 V400 H500", junctions: [[324, 560], [432, 452]], highlight: "M370 514 L383 501" },
  { path: "M735 560 H676 L568 452 V400 H500", junctions: [[676, 560], [568, 452]], highlight: "M716 560 H696" },
  { path: "M500 680 V400", junctions: [[500, 523]], highlight: "M500 553 V534" },
];

const toolCount = new Set(groups.flatMap(group => group.tools)).size;

export default function TechStack() {
  return (
    <section id="tech-stack" className={styles.section} aria-labelledby="stack-heading">
      <div className={`page-width ${styles.layout}`}>
        <div className={styles.heading}>
          <h2 id="stack-heading" className="section-title">Core stack<span>.</span></h2>
          <a className={styles.skillsLink} href="#skills">
            All technical skills <ArrowDownRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.network}>
          <svg className={styles.traces} viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
            {traces.map(({ path, junctions, highlight }) => (
              <g key={path}>
                <path className={styles.traceGlow} d={path} />
                <path className={styles.trace} d={path} />
                <path className={styles.traceHighlight} d={highlight} />
                {junctions.map(([x, y]) => <circle key={`${x},${y}`} className={styles.junction} cx={x} cy={y} r="4" />)}
              </g>
            ))}
          </svg>

          <p className={styles.hub}>
            <strong>{toolCount}</strong>
            <span>Technologies</span>
          </p>

          {groups.map(({ position, title, tools }) => (
            <section key={title} className={styles.node} data-position={position}>
              <h3>{title}</h3>
              <ul className={styles.tools}>
                {tools.map(tool => {
                  const Logo = skillIcons[tool];
                  return (
                    <li key={tool}>
                      <span className={styles.logo} aria-hidden="true"><Logo /></span>
                      <span>{toolLabels[tool] || tool}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
