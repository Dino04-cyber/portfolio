import { publishedProjects } from "@/data/projects";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={`dark ${styles.header}`}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.name}>
          Osvaldino Jovete<span className={styles.dot}>.</span>
        </p>
        <nav className={styles.nav} aria-label="Main">
          {publishedProjects.length > 0 && <a href="#work">Work</a>}
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
