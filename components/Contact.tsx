import ButtonLink from "./ButtonLink";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={`dark ${styles.section}`}>
      <div className="container">
        <h2 className={styles.title} data-animate="slide">
          Let&apos;s work together.
        </h2>
        <p className={styles.text} data-animate="rise">
          Tell me what you need.
        </p>
        <div className={styles.actions} data-animate="zoom">
          <ButtonLink href="mailto:osvaldinojovete@gmail.com" variant="primary">
            Email me
          </ButtonLink>
          <ButtonLink href="https://wa.me/27752809477" variant="outline">
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
