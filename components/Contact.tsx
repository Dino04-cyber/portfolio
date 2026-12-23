import { EMAIL, WEBSITE_ENQUIRY } from "@/lib/contact";
import ButtonLink from "./ButtonLink";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className="container section">
      <div className={styles.panel}>
        <h2 className={styles.title}>Tell me about your business.</h2>
        <ButtonLink href={WEBSITE_ENQUIRY}>WhatsApp me</ButtonLink>
        <a className={styles.email} href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>
    </section>
  );
}
