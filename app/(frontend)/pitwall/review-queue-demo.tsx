"use client";

import { useRef, useState } from "react";
import styles from "./pitwall.module.css";

const routine = { number: 41, title: "Update the help page", status: "Queued" };
const priority = { number: 42, title: "Fix the receipt layout", status: "Waiting to retry" };

export function ReviewQueueDemo() {
  const [promoted, setPromoted] = useState(false);
  const promoteButton = useRef<HTMLButtonElement>(null);
  const queue = promoted ? [priority, routine] : [routine, priority];

  return (
    <section id="pitwall-demo" className={styles.demo} aria-labelledby="pitwall-demo-title">
      <div className={styles.demoIntro}>
        <p className={styles.eyebrow}>No-install demo</p>
        <h2 id="pitwall-demo-title">Try the review queue.</h2>
        <p>
          A review is already running. The receipt fix is waiting to retry, but you need it first.
          Pick <strong>Do next</strong> to move it ahead of the routine review.
        </p>
        <p className={styles.demoNote}>This is a simulation. No sign-in, install, or real repo.</p>
        <a href="#try-pitwall" className={styles.demoLink}>Try the full local demo ↓</a>
      </div>

      <div className={styles.demoPanel}>
        <div className={styles.demoTop}>
          <span>Pitwall / Reviews</span><span>Sample data</span>
        </div>
        <div className={styles.demoBody}>
          <div className={styles.demoRunning}>
            <span className={styles.demoState}><span className={styles.signal} aria-hidden="true" /> Running</span>
            <strong>Update checkout copy</strong>
          </div>
          <ol className={styles.demoQueue} role="list" aria-label="Sample review queue">
            {queue.map((review) => {
              const isNext = promoted && review.number === priority.number;
              return (
                <li className={isNext ? styles.demoNext : undefined} key={review.number}>
                  <span className={styles.demoPr}><span>#{review.number}</span> {review.title}</span>
                  <span className={styles.demoState}>{isNext ? "Up next" : review.status}</span>
                </li>
              );
            })}
          </ol>
          <p className={styles.demoStatus} role="status">
            {promoted ? "PR #42 will run next when a slot opens." : "Moving a PR up won’t interrupt the running review."}
          </p>
          <div className={styles.demoActions}>
            <button
              ref={promoteButton}
              type="button"
              className={styles.primary}
              aria-disabled={promoted}
              onClick={() => { if (!promoted) setPromoted(true); }}
            >
              Do next
            </button>
            <button
              type="button"
              className={styles.secondary}
              disabled={!promoted}
              onClick={() => {
                setPromoted(false);
                promoteButton.current?.focus();
              }}
            >
              Reset demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
