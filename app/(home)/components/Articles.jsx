import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { config } from "@/config";
import styles from "./Articles.module.css";

export default function Articles() {
  return (
    <section id="articles" className={styles.section} aria-labelledby="articles-title">
      <div className="page-width">
        <div className={styles.heading}>
          <h2 id="articles-title" className="section-title">Articles<span>.</span></h2>
          <p>Field notes on securing, managing, and running AI systems in production.</p>
        </div>
        <div className={styles.list}>
          {config.articles.map(({ slug, url, image, topic, title, description }) => (
            <article key={slug}>
              <a className={styles.card} href={url} target="_blank" rel="noopener noreferrer"
                aria-labelledby={`${slug}-title ${slug}-action`} aria-describedby={`${slug}-description`}>
                <div className={styles.book}>
                  <div className={styles.leaf} aria-hidden="true" />
                  <div className={styles.cover} aria-hidden="true">
                    <div className={styles.artwork}>
                      <Image src={image} alt="" fill sizes="(max-width: 680px) 90vw, (max-width: 1040px) 42vw, 30vw" />
                    </div>
                    <div className={styles.coverText}>
                      <p className={styles.topic}>{topic}</p>
                      <p className={styles.coverTitle}>{title}</p>
                      <ArrowUpRight size={21} className={styles.coverArrow} />
                    </div>
                  </div>
                  <div className={styles.page}>
                    <p className={styles.topic}>{topic}</p>
                    <h3 id={`${slug}-title`}>{title}</h3>
                    <p id={`${slug}-description`} className={styles.description}>{description}</p>
                    <span id={`${slug}-action`} className={styles.action}>
                      Read on LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
