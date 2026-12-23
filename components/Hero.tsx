import { WEBSITE_ENQUIRY } from "@/lib/contact";
import ButtonLink from "./ButtonLink";
import ExampleChat from "./ExampleChat";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={`container ${styles.hero}`}>
      <div className={styles.intro}>
        <h1 className={styles.title}>
          {/* &nbsp; stops "Cape Town" splitting across two lines. */}
          Websites that help Cape&nbsp;Town businesses get found and contacted.
        </h1>
        <p className={styles.text}>
          A website, your Google Business Profile and an easy way for customers
          to reach you.
        </p>
        <ButtonLink href={WEBSITE_ENQUIRY}>WhatsApp me</ButtonLink>
      </div>

      <ExampleChat />
    </section>
  );
}
