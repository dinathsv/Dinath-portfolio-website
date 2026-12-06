import Image from "next/image";
import { Clock3, MapPin } from "lucide-react";
import LocalTime from "./LocalTime";
import styles from "./Hero.module.css";

export default function Portrait() {
  return (
    <figure className={styles.portrait}>
      <div className={styles.photo}>
        <Image src="/my-profile.jpeg" alt="Sivaranjan Dinath" fill priority
          sizes="(max-width: 720px) 90vw, (max-width: 1200px) 40vw, 495px" />
        <span className={styles.crop} aria-hidden="true" />
      </div>
      <figcaption className={styles.caption}>
        <span><MapPin size={14} aria-hidden="true" /> Colombo, Sri Lanka</span>
        <span><Clock3 size={14} aria-hidden="true" /> <LocalTime /></span>
      </figcaption>
    </figure>
  );
}
