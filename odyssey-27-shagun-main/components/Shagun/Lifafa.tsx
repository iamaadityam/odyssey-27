"use client";

import { useEffect, useState } from "react";
import Coin from "./Coin";
import Note from "./Note";
import Word from "./Word";
import { breakdown, inr } from "./money";
import styles from "./Shagun.module.css";

// How each note sits in the bundle: [left %, top cqw, degrees]
const BUNDLE = [
  [5, 0, -0.8],
  [0, 1.7, 0.7],
  [7, 3.1, -0.3],
  [2, 4.6, 1.1],
  [5, 6, -0.6],
];

const PEEL = [
  "Go on, try to peel the coin off.",
  "Glued.",
  "Still glued.",
  "The edge is lifting a bit.",
  "Careful, you’ll tear the paper.",
];

type Props = {
  amount: number;
  sealed: boolean;
  name: string;
  message: string;
  onName: (v: string) => void;
  onMessage: (v: string) => void;
};

export default function Lifafa({
  amount,
  sealed,
  name,
  message,
  onName,
  onMessage,
}: Props) {
  const [pulls, setPulls] = useState(0);
  const coinOff = pulls >= PEEL.length && !sealed;

  // Sealing presses the coin back down for good.
  useEffect(() => {
    if (sealed) setPulls(0);
  }, [sealed]);

  const bundle = breakdown(amount)
    .notes.flatMap(({ value, count }) =>
      Array.from({ length: Math.min(count, 5) }, () => value)
    )
    .slice(0, 5);

  const pull = () => setPulls((n) => (n >= PEEL.length ? 0 : n + 1));

  return (
    <div className={styles.lifafaBox}>
      <div className={`${styles.lifafa} ${sealed ? styles.sealed : ""}`}>
        <div className={styles.flap} aria-hidden="true" />
        <div className={styles.back} aria-hidden="true" />

        <div className={styles.bundle} aria-hidden="true">
          {bundle.map((value, i) => {
            const [left, top, turn] = BUNDLE[i];
            return (
              <div
                key={`${amount}-${i}`}
                className={styles.note}
                style={{
                  left: `${left}%`,
                  top: `${top}cqw`,
                  rotate: `${turn}deg`,
                  animationDelay: `${i * 45}ms`,
                }}
              >
                <Note value={value} />
              </div>
            );
          })}
        </div>

        <div className={styles.face}>
          <div className={styles.frame} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/kairi.svg" alt="" className={styles.kairi} />
          </div>

          <div className={styles.foilTitle}>
            <Word>shagun</Word>
          </div>

          <div className={styles.coinSpot}>
            <span className={styles.glue} aria-hidden="true" />
            <button
              key={coinOff ? "off" : pulls}
              type="button"
              className={`${styles.coin} ${coinOff ? styles.coinOff : ""} ${
                pulls > 0 && !coinOff ? styles.coinTug : ""
              }`}
              onClick={pull}
              disabled={sealed}
              aria-label={
                coinOff ? "Put the ₹1 coin back" : "Try to peel off the ₹1 coin"
              }
            >
              <Coin />
            </button>
          </div>

          <div className={styles.slip}>
            <label htmlFor="donorName">With best compliments from</label>
            <input
              id="donorName"
              type="text"
              maxLength={32}
              autoComplete="name"
              placeholder="your name"
              value={name}
              readOnly={sealed}
              onChange={(e) => onName(e.target.value)}
            />
            <label className={styles.sr} htmlFor="blessingMsg">
              A line for them (optional)
            </label>
            <input
              id="blessingMsg"
              type="text"
              maxLength={48}
              placeholder="and a line for them, if you like"
              value={message}
              readOnly={sealed}
              onChange={(e) => onMessage(e.target.value)}
            />
          </div>
        </div>
      </div>

      <p className={styles.peelLine} aria-live="polite">
        {sealed
          ? "Shut. The coin stays on."
          : coinOff
            ? `Got it. Now the lifafa is only worth ${inr(amount - 1)}. Put it back.`
            : PEEL[pulls]}
      </p>
    </div>
  );
}
