import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        <h2 data-animate="slide">About me</h2>
        <div className={styles.text} data-animate="rise">
          <p>
            I&apos;m a Cape Town developer with a front-end development
            certificate from CodeSpace Academy.
          </p>
          <p>
            I build responsive websites that work on phones, tablets and
            computers, so your customers can reach you from whatever they have
            in hand.
          </p>
        </div>
      </div>
    </section>
  );
}
