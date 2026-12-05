"use client";

import { useRef, useState } from "react";
import { ArrowRight, Braces, Database, Layers3 } from "lucide-react";
import { FaJava } from "react-icons/fa";
import {
  SiApachekafka, SiDocker, SiFastapi, SiKubernetes, SiLangchain, SiLaravel,
  SiPostgresql, SiPython, SiReact, SiRedis, SiSpringboot,
} from "react-icons/si";
import styles from "./TechStack.module.css";

const groups = [
  {
    id: "development",
    title: "Application development",
    Icon: Braces,
    tools: [
      ["Java", "Service development", FaJava],
      ["Python", "APIs and ML", SiPython],
      ["Spring Boot", "Backend services", SiSpringboot],
      ["FastAPI", "Python APIs", SiFastapi],
      ["Laravel", "Client platforms", SiLaravel],
      ["React", "Web interfaces", SiReact],
    ],
  },
  {
    id: "data",
    title: "Data & AI",
    Icon: Database,
    tools: [
      ["PostgreSQL", "Relational and spatial data", SiPostgresql],
      ["Redis", "Caching", SiRedis],
      ["Kafka", "Event streaming", SiApachekafka],
      ["LangChain", "AI agents and retrieval", SiLangchain],
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    Icon: Layers3,
    tools: [
      ["Docker", "Application containers", SiDocker],
      ["Kubernetes", "Container orchestration", SiKubernetes],
    ],
  },
];

export default function TechStack() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef(null);

  function handleTabKey(event, index) {
    let next;
    switch (event.key) {
      case "ArrowRight":
        next = (index + 1) % groups.length;
        break;
      case "ArrowLeft":
        next = (index + groups.length - 1) % groups.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = groups.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current.children[next].focus();
  }

  return (
    <section id="tech-stack" aria-labelledby="stack-heading" tabIndex={-1} className={styles.section}>
      <div className={`page-width ${styles.layout}`}>
        <div className={styles.heading}>
          <h2 id="stack-heading">Core stack<span>.</span></h2>
          <a href="#skills" className="text-link">See all skills <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className={styles.board}>
          <div ref={tabs} className={styles.tabs} role="tablist" aria-label="Technology categories">
            {groups.map(({ id, title, Icon }, index) => (
              <button
                key={id}
                id={`stack-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={index === selected}
                aria-controls={`stack-panel-${id}`}
                tabIndex={index === selected ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => handleTabKey(event, index)}
              >
                <Icon size={18} aria-hidden="true" /> {title}
              </button>
            ))}
          </div>
          {groups.map(({ id, tools }, index) => (
            <div
              key={id}
              className={styles.panel}
              id={`stack-panel-${id}`}
              role="tabpanel"
              aria-labelledby={`stack-tab-${id}`}
              tabIndex={0}
              hidden={selected !== index}
            >
              <ul className={styles.tools}>
                {tools.map(([name, purpose, Icon]) => (
                  <li key={name}>
                    <span className={styles.icon}><Icon aria-hidden="true" /></span>
                    <div><p>{name}</p><span>{purpose}</span></div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
