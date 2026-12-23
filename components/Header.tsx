import { publishedProjects } from "@/data/projects";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={`container ${styles.header}`}>
      <p className={styles.name}>Osvaldino Jovete</p>
      <nav className={styles.nav} aria-label="Main">
        {publishedProjects.length > 0 && <a href="#work">Work</a>}
        <a href="#packages">Packages</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
