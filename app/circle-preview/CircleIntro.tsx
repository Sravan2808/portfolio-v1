"use client";

import { useState } from "react";
import styles from "./circle.module.css";

export default function CircleIntro() {
  const [take, setTake] = useState(0);
  return (
    <>
      <div key={take} className={styles.stage} aria-hidden="true">
        <div className={styles.disc} />
      </div>
      <button className={styles.replay} onClick={() => setTake(n => n + 1)}>
        ↻ Replay circle
      </button>
    </>
  );
}
