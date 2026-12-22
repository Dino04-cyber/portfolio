import type { ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  variant: "primary" | "outline";
  children: ReactNode;
};

export default function ButtonLink({
  href,
  variant,
  children,
}: ButtonLinkProps) {
  return (
    <a href={href} className={`${styles.button} ${styles[variant]}`}>
      {children}
    </a>
  );
}
