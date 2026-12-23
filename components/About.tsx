import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={`container section ${styles.about}`}>
      {/* Placeholder: swap for a photo when there is a good one. */}
      <div className={styles.initials} aria-hidden="true">
        OJ
      </div>
      <div>
        <h2>About</h2>
        <p className={styles.text}>
          I&apos;m Osvaldino, a web developer in Cape Town with a front-end
          certificate from CodeSpace Academy. You deal directly with me, from
          the first chat to updates after launch.
        </p>
      </div>
    </section>
  );
}
