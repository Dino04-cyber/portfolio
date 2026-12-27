"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import styles from "./BeforeAfter.module.css";

// A made-up barber shop, so it is labelled as a demo. The slider is a real
// range input, which gives us keyboard and touch support for free.
export default function BeforeAfter() {
  const [split, setSplit] = useState(32);

  return (
    <div className={styles.wrap}>
      <div className="section-intro">
        <div>
          <p className={`label ${styles.heading}`}>
            Before / After <span className="pill">Demo</span>
          </p>
          <h3 className={styles.title}>From missed calls to messages.</h3>
        </div>
        <p>
          Drag the slider to compare. This is a design I made for an imaginary
          barber shop, not a real client.
        </p>
      </div>

      <div
        className={styles.frame}
        style={{ "--split": split } as CSSProperties}
      >
        <OldSite />
        <NewSite />
        <div className={styles.handle} aria-hidden="true">
          ↔
        </div>
        <input
          className={styles.slider}
          type="range"
          min={0}
          max={100}
          step="any"
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
          aria-label="Compare the old and new barber shop website"
          aria-valuetext={`${Math.round(split)}% old website, ${Math.round(100 - split)}% new website`}
        />
      </div>
    </div>
  );
}

function OldSite() {
  return (
    <div className={styles.before} aria-hidden="true">
      <p className={styles.oldTitle}>Welcome To Our Barber Shop</p>
      <p className={styles.oldLinks}>Home | About | News | Links</p>
      <p>
        We are a barber shop. To make an appointment please phone us during
        office hours. If there is no answer please try again later.
      </p>
      <p className={styles.oldLinks}>Click here for opening times</p>
    </div>
  );
}

function NewSite() {
  return (
    <div className={styles.after} aria-hidden="true">
      <Image
        className={styles.photo}
        src="/barber-demo.webp"
        alt=""
        fill
        sizes="(min-width: 1440px) 1296px, 92vw"
      />
      <div className={styles.content}>
        <div className={styles.pitch}>
          <p className={styles.shop}>The Barber Shop</p>
          <p className={styles.headline}>
            Sharp cuts, <em>one message away.</em>
          </p>
          <p className={styles.hours}>Open today until 18:00</p>
        </div>

        <div className={styles.booking}>
          <p className={styles.bookingTitle}>Choose a service</p>
          <ul className={styles.choices}>
            <li>Haircut</li>
            <li data-chosen="true">Cut and beard</li>
            <li>Kids&apos; cut</li>
          </ul>
          <p className={styles.confirm}>Book on WhatsApp</p>
          <div className={styles.chat}>
            <p>Hi, can I book a cut and beard for Saturday?</p>
            <p>Sure, 10:30 is open!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
