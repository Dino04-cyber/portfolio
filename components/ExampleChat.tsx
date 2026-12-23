import styles from "./ExampleChat.module.css";

// Shows what a customer enquiry looks like. Labelled as an example.
export default function ExampleChat() {
  return (
    <figure className={styles.chat}>
      <TableMountain />
      <div className={styles.messages}>
        <figcaption className={styles.caption}>Example chat</figcaption>
        <p className={styles.customer}>
          <span className="visually-hidden">Customer: </span>
          Hey, I found you on Google and had a look at your site. Are you open
          on Saturday?
        </p>
        <p className={styles.business}>
          <span className="visually-hidden">Your business: </span>
          Yes, 9am to 2pm. Come say hi!
        </p>
      </div>
    </figure>
  );
}

function TableMountain() {
  return (
    <svg className={styles.scene} viewBox="0 0 400 200" aria-hidden="true">
      <rect width="400" height="200" fill="var(--accent-soft)" />
      <circle cx="318" cy="52" r="24" fill="var(--card)" />
      <path
        d="M0 168 L34 132 L58 92 L74 118 L96 126 L122 80 L132 74 L276 72 L288 80 L312 122 L338 112 L356 98 L376 120 L400 142 V200 H0 Z"
        fill="var(--accent)"
      />
      <path
        d="M0 172 Q60 150 130 164 T270 160 T400 168 V200 H0 Z"
        fill="var(--heading)"
      />
      <g fill="var(--page)">
        <path d="M60 178 V160 L72 150 L84 160 V178 Z" />
        <path d="M92 178 V152 H114 V178 Z" />
        <path d="M122 178 V162 L135 152 L148 162 V178 Z" />
        <path d="M236 178 V156 H262 V178 Z" />
        <path d="M270 178 V164 L282 154 L294 164 V178 Z" />
      </g>
      <rect y="178" width="400" height="22" fill="var(--border)" />
    </svg>
  );
}
