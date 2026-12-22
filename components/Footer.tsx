import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        Osvaldino Jovete, Cape Town ·{" "}
        <a className={styles.link} href="https://github.com/Dino04-cyber">
          GitHub
        </a>
      </p>
    </footer>
  );
}
