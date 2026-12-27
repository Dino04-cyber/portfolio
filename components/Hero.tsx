import { WEBSITE_ENQUIRY } from "@/lib/contact";
import ButtonLink from "./ButtonLink";
import styles from "./Hero.module.css";
import HeroArt from "./HeroArt";

const strengths = [
  "Mobile first",
  "WhatsApp booking",
  "Google Business Profile",
  "Google Maps",
  "Local SEO",
  "Automation",
];

export default function Hero() {
  return (
    <>
      <section className={`container ${styles.hero}`}>
        <div>
          <p className="label">Independent web developer</p>
          <h1 className={styles.title}>
            Websites that help Cape&nbsp;Town businesses get found and booked.
          </h1>
          <p className={styles.text}>
            I&apos;m Osvaldino. I build websites that help customers find you
            and message you on WhatsApp to book, in a few taps.
          </p>
          <div className={styles.actions}>
            <ButtonLink href={WEBSITE_ENQUIRY}>WhatsApp me</ButtonLink>
            <ButtonLink href="#services" variant="outline" arrow="↓">
              See services
            </ButtonLink>
          </div>
        </div>

        <HeroArt />
      </section>

      <ul className={`label ${styles.strip}`}>
        {strengths.map((strength) => (
          <li key={strength}>{strength}</li>
        ))}
      </ul>
    </>
  );
}
