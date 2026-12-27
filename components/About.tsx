import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className="container section">
      <div className={styles.about}>
        {/* Placeholder: swap for a photo when there is a good one. */}
        <div className={styles.initials} aria-hidden="true">
          OJ
        </div>
        <div>
          <p className="label">03 / About</p>
          <h2 className={styles.title}>You deal directly with me.</h2>
          <p className={styles.text}>
            I&apos;m Osvaldino, a web developer in Cape&nbsp;Town, trained in
            software development at CodeSpace Academy. I use that background to
            build websites that make it easy for customers to reach you, and
            I&apos;m your contact from the first chat to updates after launch.
          </p>
        </div>
      </div>
    </section>
  );
}
