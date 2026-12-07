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
            As a dedicated software engineer with recent freelancing experience, I have
            developed end-to-end web and software solutions for diverse clients, focusing
            on robust backend systems, intuitive UI/UX designs, and scalable applications.
            My work includes delivering custom logistics platforms and service booking
            systems that drive operational efficiency.
          </p>
          <p>
            Currently pursuing a Bachelor of Information Technology degree and a National
            Diploma in Information Technology at the University of Moratuwa, I am committed
            to academic and professional growth. My skills in association rule mining,
            k-means clustering, and the Apriori Algorithm complement certifications in
            Python, Java, and programming fundamentals, equipping me to thrive in dynamic
            tech environments.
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
