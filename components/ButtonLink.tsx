"use client";

import { useState, type ReactNode } from "react";
import styles from "./ButtonLink.module.css";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "light";
  arrow?: "↗" | "↓";
};

export default function ButtonLink({
  href,
  children,
  variant = "solid",
  arrow = "↗",
}: ButtonLinkProps) {
  // Where the button was last pressed. The count is used as a React key, so
  // each press makes new elements and the animations start again.
  const [press, setPress] = useState({ count: 0, x: 0, y: 0 });

  function animate(button: HTMLElement, clientX?: number, clientY?: number) {
    const box = button.getBoundingClientRect();
    setPress((last) => ({
      count: last.count + 1,
      x: clientX === undefined ? box.width / 2 : clientX - box.left,
      y: clientY === undefined ? box.height / 2 : clientY - box.top,
    }));
  }

  return (
    <a
      href={href}
      className={`${styles.button} ${styles[variant]}`}
      onPointerDown={(event) =>
        animate(event.currentTarget, event.clientX, event.clientY)
      }
      // The Enter key has no pointer, so the ripple starts in the middle.
      onKeyDown={(event) => {
        if (event.key === "Enter" && !event.repeat) {
          animate(event.currentTarget);
        }
      }}
    >
      {press.count > 0 && (
        <span
          key={`ripple-${press.count}`}
          className={styles.ripple}
          style={{ left: press.x, top: press.y }}
          aria-hidden="true"
        />
      )}
      {children}
      <span
        key={`arrow-${press.count}`}
        className={`${styles.arrow} ${press.count > 0 ? styles.launch : ""}`}
        data-arrow={arrow}
        aria-hidden="true"
      >
        {arrow}
      </span>
    </a>
  );
}
