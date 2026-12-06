import { ArrowUp } from "lucide-react";
import { config } from "@/config";
import styles from "./SocialLinks.module.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <small>© {new Date().getFullYear()} {config.developer.name}</small>
        <div className={styles.actions}>
          <nav className={styles.socials} aria-label="Social and contact links">
            {config.contactInfo.map(({ label, link, icon }) => (
              <a key={label} href={link} className={styles.social} aria-label={label} data-channel={label}>
                <span aria-hidden="true">{icon}</span>
              </a>
            ))}
          </nav>
          <a className="to-top" href="#top" aria-label="Back to top"><ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
