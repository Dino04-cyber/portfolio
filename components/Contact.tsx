import { EMAIL, WEBSITE_ENQUIRY } from "@/lib/contact";
import ButtonLink from "./ButtonLink";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className="container">
      <div className={`rise ${styles.panel}`}>
        <div>
          <p className="label">04 / Contact</p>
          <h2>Let&apos;s work together.</h2>
          <p className={styles.text}>
            Contact me and let&apos;s collaborate.
          </p>
        </div>
        <div className={styles.actions}>
          <ButtonLink href={WEBSITE_ENQUIRY} variant="light">
            WhatsApp me
          </ButtonLink>
          <ButtonLink href={`mailto:${EMAIL}`} variant="light">
            {EMAIL}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
