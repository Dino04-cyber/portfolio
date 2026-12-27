import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`container label ${styles.footer}`}>
      <p className={styles.name}>
        <Image src="/logo.webp" alt="" width={32} height={30} />
        Osvaldino Jovete
      </p>
      <p>Independent web development, Cape&nbsp;Town</p>
      <a href="https://github.com/Dino04-cyber">GitHub</a>
      <a href="#top">
        Back to top <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}
