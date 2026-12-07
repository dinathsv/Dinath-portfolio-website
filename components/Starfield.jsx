import styles from "./Starfield.module.css";

export default function Starfield() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <span className={styles.fine} />
      <span className={styles.medium} />
      <span className={styles.bright} />
    </div>
  );
}
