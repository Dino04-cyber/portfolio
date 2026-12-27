import Image from "next/image";
import { WEBSITE_ENQUIRY } from "@/lib/contact";
import ButtonLink from "./ButtonLink";
import styles from "./Header.module.css";

const links = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Image
          className={styles.logo}
          src="/logo.webp"
          alt="Osvaldino Jovete"
          width={160}
          height={151}
          loading="eager"
        />
        <nav className={styles.nav} aria-label="Main">
          {links.map((link, index) => (
            <a key={link.href} href={link.href}>
              <span className={styles.number} aria-hidden="true">
                0{index + 1}
              </span>
              {link.label}
            </a>
          ))}
        </nav>
        <ButtonLink href={WEBSITE_ENQUIRY}>WhatsApp me</ButtonLink>
      </div>
    </header>
  );
}
