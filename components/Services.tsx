import { services } from "@/data/services";
import { SERVICES_ENQUIRY } from "@/lib/contact";
import BeforeAfter from "./BeforeAfter";
import ButtonLink from "./ButtonLink";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="services" className={styles.band}>
      <div className="container section">
        <div className="section-intro">
          <div>
            <p className="label">02 / Services</p>
            <h2>Get found. Get booked.</h2>
          </div>
          <p>
            Pick one or combine a few. Send me a message and we&apos;ll work
            out what your business needs first.
          </p>
        </div>
        <div className={`rise ${styles.card}`}>
          <ul className={styles.list}>
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
          <ButtonLink href={SERVICES_ENQUIRY}>Enquire</ButtonLink>
        </div>
        <BeforeAfter />
      </div>
    </section>
  );
}
