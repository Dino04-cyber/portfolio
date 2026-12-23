import { packages } from "@/data/packages";
import ButtonLink from "./ButtonLink";
import styles from "./Packages.module.css";

export default function Packages() {
  return (
    <section id="packages" className="container section">
      <h2>Packages</h2>
      <div className={styles.list}>
        {packages.map((item) => (
          <article key={item.name} className={styles.card}>
            <h3 className={styles.name}>{item.name}</h3>
            <p className={styles.price}>{item.setup}</p>
            <p>once-off, {item.monthly}</p>
            <ul className={styles.features}>
              {item.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <ButtonLink href={item.link}>Ask about {item.name}</ButtonLink>
          </article>
        ))}
      </div>
      <p className={styles.note}>
        The price depends on how many pages you need. Domain, tool fees and
        WhatsApp message costs are extra, and booking setup can be added.
      </p>
    </section>
  );
}
