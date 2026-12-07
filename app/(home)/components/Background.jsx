import { BriefcaseBusiness, Download } from "lucide-react";
import { config } from "@/config";
import EducationTimeline from "./EducationTimeline";
import styles from "./Background.module.css";
import experience from "./ExperienceCards.module.css";

export default function Background() {
  return (
    <section id="about" aria-labelledby="about-title" className={styles.section}>
      <div className="page-width">
        <div className={styles.intro}>
          <h2 id="about-title" className="section-title">About me<span>.</span></h2>
          <p>
            I study IT at the University of Moratuwa. For my freelance clients,
            I’ve handled everything from setting up domains to tracking down
            errors in production. I’m especially interested in API gateways and
            how services authenticate and talk to each other.
          </p>
          <a className={styles.cvLink} href="/Dinath_Sivaranjan_CV.pdf" download>
            <Download size={17} aria-hidden="true" /> Download my CV <span>PDF</span>
          </a>
        </div>

        <EducationTimeline courses={config.education} />

        <section id="experience" className={styles.subsection} aria-labelledby="experience-title">
          <h3 className={styles.sectionTitle} id="experience-title">
            <BriefcaseBusiness aria-hidden="true" />Experience
          </h3>
          <ol className={experience.cards}>
            {config.experiences.map((job) => (
              <li key={job.company} className={experience.card}>
                <p className={experience.period}>{job.period.replace(" - ", " – ")}</p>
                <h4 className={experience.title}>{job.position}</h4>
                <p className={experience.organization}>{job.company} · {job.location}</p>
                <p className={experience.description}>{job.description}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </section>
  );
}
