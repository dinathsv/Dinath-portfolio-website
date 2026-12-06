import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { config } from "@/config";
import styles from "./Articles.module.css";

export default function Articles() {
  return (
    <section id="articles" className={styles.section} aria-labelledby="articles-title">
      <div className={`page-width ${styles.layout}`}>
        <div className={styles.heading}>
          <h2 id="articles-title" className="section-title">Articles<span>.</span></h2>
          <p>Field notes on securing, managing, and running AI systems in production.</p>
        </div>
        <div className={styles.list}>
          {config.articles.map(article => (
            <article key={article.slug}>
              <a className={styles.card} href={article.url} target="_blank" rel="noopener noreferrer"
                aria-labelledby={`${article.slug}-title ${article.slug}-action`}>
                <div className={styles.cover}>
                  <Image src={article.image} alt="" fill sizes="(max-width: 570px) 90vw, 160px" />
                </div>
                <div>
                  <p className={styles.topic}>{article.topic}</p>
                  <h3 id={`${article.slug}-title`}>{article.title}</h3>
                  <p className={styles.description}>{article.description}</p>
                  <span id={`${article.slug}-action`} className={styles.action}>
                    Read on LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
