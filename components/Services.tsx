import styles from "./Services.module.css";

const services = [
  {
    title: "Business websites",
    description:
      "A clear site that tells customers what you do and how to reach you.",
  },
  {
    title: "Landing pages",
    description: "One focused page for a product, service or event.",
  },
  {
    title: "Updates and fixes",
    description: "Mobile layout, broken features and content changes.",
  },
];

export default function Services() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 data-animate="slide">What I can do for you</h2>
        <ul className={styles.list}>
          {services.map((service) => (
            <li
              key={service.title}
              className={styles.item}
              data-animate="rise"
            >
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
