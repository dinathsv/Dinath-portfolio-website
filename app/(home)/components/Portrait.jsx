import Image from "next/image";
import { MapPin } from "lucide-react";
import LocalTime from "./LocalTime";
import styles from "./Hero.module.css";

export default function Portrait() {
  return (
    <figure className={styles.portrait}>
      <div className={styles.print}>
        <div className={styles.geometry} aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className={styles.photo}>
          <Image src="/my-profile.jpeg" fill priority
            sizes="(max-width: 580px) 70vw, (max-width: 800px) 360px, (max-width: 1392px) 30vw, 380px"
            alt="Portrait of Sivaranjan Dinath" className={styles.portraitImage} />
        </div>
      </div>
      <figcaption className={styles.caption}>
        <span><MapPin aria-hidden="true" size={15} /> Colombo, Sri Lanka</span>
        <LocalTime />
      </figcaption>
    </figure>
  );
}
