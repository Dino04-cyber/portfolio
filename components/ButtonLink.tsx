import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
};

export default function ButtonLink({ href, children }: ButtonLinkProps) {
  return (
    <a href={href} className={styles.button}>
      {children}
    </a>
  );
}
