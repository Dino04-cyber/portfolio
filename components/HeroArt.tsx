"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import styles from "./HeroArt.module.css";

// The layers follow the mouse at different depths (3D parallax). This only
// writes --x and --y, from -1 to 1. The CSS file does the movement.
export default function HeroArt() {
  const panel = useRef<HTMLDivElement>(null);
  const box = useRef<DOMRect | null>(null);
  const [paused, setPaused] = useState(false);

  function setTilt(x: number, y: number) {
    panel.current?.style.setProperty("--x", x.toFixed(3));
    panel.current?.style.setProperty("--y", y.toFixed(3));
  }

  function handleEnter() {
    // Measured once here, not on every mouse move, to keep it smooth.
    box.current = panel.current?.getBoundingClientRect() ?? null;
  }

  function handleMove(event: PointerEvent) {
    if (event.pointerType !== "mouse" || !box.current) return;
    const { left, top, width, height } = box.current;
    setTilt(
      ((event.clientX - left) / width) * 2 - 1,
      ((event.clientY - top) / height) * 2 - 1,
    );
  }

  return (
    <div
      ref={panel}
      className={styles.art}
      data-paused={paused}
      onPointerEnter={handleEnter}
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt(0, 0)}
    >
      <div className={styles.panel}>
        <Image className={styles.grid} src="/art/grid.svg" alt="" width={608} height={496} loading="eager" />
        <div className={styles.depth}>
          <Image className={styles.ribbon} src="/art/ribbon.svg" alt="" width={559} height={473} loading="eager" />
        </div>
        <button
          type="button"
          className={styles.pause}
          onClick={() => setPaused(!paused)}
        >
          {/* The key makes the new label pop in on each click. */}
          <span key={String(paused)} className={styles.pauseLabel}>
            {paused ? "Play motion" : "Pause motion"}
          </span>
        </button>
      </div>
      <div className={styles.goal}>
        <span className={styles.icon} aria-hidden="true">
          ↗
        </span>
        <p>
          <span className="label">The goal</span>
          <strong>Easy to find, easy to book</strong>
        </p>
      </div>
    </div>
  );
}
