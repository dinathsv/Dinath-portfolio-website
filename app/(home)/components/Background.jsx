import { BadgeCheck, BriefcaseBusiness, Download, Trophy } from "lucide-react";
import { config } from "@/config";
import EducationTimeline from "./EducationTimeline";
import TechnicalSkills from "./TechnicalSkills";
import styles from "./Background.module.css";
import experience from "./ExperienceCards.module.css";

function Award({ award }) {
  return (
    <article className={styles.award}>
      <Trophy className={styles.medal} aria-hidden="true" />
      <div>
        <p className={styles.awardDate}>Award · {award.date}</p>
        <h3>{award.title}</h3>
        <p className={styles.event}>{award.event}</p>
      </div>
    </article>
  );
}

export default function Background() {
  return (
    <section id="about" aria-labelledby="about-title" className={styles.about}>
      <div className="page-width">
        <div className={styles.lead}>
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
          <div id="awards" className={styles.awards}>
            {config.awards.map((award) => <Award key={award.title} award={award} />)}
          </div>
        </div>

        <div className={styles.history}>
          <section id="experience" aria-labelledby="experience-title">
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

          <section id="certifications" aria-labelledby="certifications-title">
            <h3 className={styles.sectionTitle} id="certifications-title">Certifications</h3>
            <ul className={styles.certificates}>
              {config.certifications.map((certificate) => (
                <li key={certificate}><BadgeCheck aria-hidden="true" />{certificate}</li>
              ))}
            </ul>
          </section>
        </div>

        <EducationTimeline courses={config.education} />
        <TechnicalSkills groups={config.skills} />
      </div>
    </section>
  );
}
