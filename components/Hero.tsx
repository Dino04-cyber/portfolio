import { publishedProjects } from "@/data/projects";
import ButtonLink from "./ButtonLink";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className="dark">
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.role}>Web developer in Cape Town</p>
          <h1 className={styles.title}>
            Clean, fast websites. <span>Built with care.</span>
          </h1>
          <p className={styles.intro}>
            I build websites and web apps for small businesses, and I&apos;m
            open to junior developer roles.
          </p>
          <div className={styles.actions}>
            <ButtonLink href="#contact" variant="primary">
              Start a project
            </ButtonLink>
            {publishedProjects.length > 0 && (
              <ButtonLink href="#work" variant="outline">
                View my work
              </ButtonLink>
            )}
          </div>
        </div>
        <DeviceIllustration />
      </div>
    </section>
  );
}

// Decorative browser window and phone, drawn with CSS shapes.
function DeviceIllustration() {
  return (
    <div className={styles.devices} aria-hidden="true" data-hero-devices>
      <div className={styles.browser}>
        <div className={styles.browserHeading} />
        <div className={styles.browserLine} />
        <div className={styles.browserLineShort} />
      </div>
      <div className={styles.phone}>
        <div className={styles.phoneHeading} />
        <div className={styles.phoneImage} />
        <div className={styles.phoneLine} />
        <div className={styles.phoneLineShort} />
      </div>
    </div>
  );
}
