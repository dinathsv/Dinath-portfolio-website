import { SquareCode } from "lucide-react";
import { config } from "@/config";
import { skillIcons } from "./skillIcons";
import styles from "./TechStack.module.css";

const groupPositions = {
  Languages: "north",
  "Backend & Frameworks": "northwest",
  "Frontend & Mobile": "northeast",
  "APIs & Architecture": "west",
  "AI & Machine Learning": "east",
  "DevOps & Operations": "southwest",
  Databases: "southeast",
};

const traces = [
  { path: "M500 133 V400", junctions: [[500, 280]], highlight: "M500 251 V269" },
  { path: "M265 152 H324 L435 312 V400 H500", junctions: [[324, 152], [435, 312]], highlight: "M341 177 L353 194" },
  { path: "M735 152 H676 L565 312 V400 H500", junctions: [[676, 152], [565, 312]], highlight: "M660 175 L648 192" },
  { path: "M265 400 H500", junctions: [[328, 400]], highlight: "M351 400 H371" },
  { path: "M735 400 H500", junctions: [[672, 400]], highlight: "M649 400 H629" },
  { path: "M265 667 H324 L435 488 V400 H500", junctions: [[324, 667], [435, 488]], highlight: "M344 634 L356 615" },
  { path: "M735 667 H676 L565 488 V400 H500", junctions: [[676, 667], [565, 488]], highlight: "M654 631 L642 612" },
];

export default function TechStack() {
  const groups = config.skills;
  const skillCount = new Set(groups.flatMap(group => group.skills.map(skill => skill.name))).size;

  return (
    <section id="tech-stack" className={styles.section} aria-labelledby="stack-heading">
      <div className={`page-width ${styles.layout}`}>
        <div id="skills" className={styles.heading}>
          <h2 id="stack-heading" className="section-title">Core stack<span>.</span></h2>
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
            <strong>{skillCount}</strong>
            <span>Technical skills</span>
          </p>

          {groups.map(({ title, skills }) => (
            <section key={title} className={styles.node} data-position={groupPositions[title]}>
              <h3>{title}</h3>
              <ul className={styles.tools}>
                {skills.map(({ name, hot }) => {
                  const Logo = skillIcons[name] || SquareCode;
                  return (
                    <li key={name} data-featured={hot || undefined}>
                      <span className={styles.logo} aria-hidden="true"><Logo /></span>
                      <span>{name}</span>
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
