"use client";

import { useState } from "react";
import CoinToss from "./CoinToss";
import Lifafa from "./Lifafa";
import Register, { type Entry } from "./Register";
import { describe, endInOne, inr } from "./money";
import styles from "./Shagun.module.css";

// What you give depends on who you are at the wedding.
const PRESETS = [
  { amount: 101, who: "padosi" },
  { amount: 501, who: "dost" },
  { amount: 1101, who: "chacha-chachi" },
  { amount: 2101, who: "mama-mami" },
];

function PenCircle() {
  return (
    <svg
      viewBox="0 0 120 54"
      preserveAspectRatio="none"
      className={styles.penCircle}
      aria-hidden="true"
    >
      <path
        pathLength="1"
        d="M31 8C61-1 106 3 114 22C121 41 84 52 51 50C22 49 2 40 5 25C8 11 40 3 77 6"
      />
    </svg>
  );
}

type Props = {
  /** Called when a lifafa is sealed. Start the payment from here. */
  onSeal?: (lifafa: Entry) => void;
};

/** Everything between the page title and the rooftops on /shagun/. */
export default function Shagun({ onSeal }: Props) {
  const [preset, setPreset] = useState(501);
  const [other, setOther] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sealed, setSealed] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);

  const typed = parseInt(other, 10) || 0;
  const amount = typed || preset;

  const pick = (value: number) => {
    setPreset(value);
    setOther("");
    setSealed(false);
  };

  const type = (value: string) => {
    setOther(value.replace(/\D/g, "").slice(0, 7));
    setSealed(false);
  };

  const seal = () => {
    const lifafa = { name: name.trim(), message: message.trim(), amount };
    setEntries((list) => [...list, lifafa]);
    setSealed(true);
    onSeal?.(lifafa);
  };

  const another = () => {
    setName("");
    setMessage("");
    setSealed(false);
  };

  return (
    <div className={styles.root}>
      <section className={styles.give} aria-label="Give shagun">
        <div>
          <Lifafa
            amount={amount}
            sealed={sealed}
            name={name}
            message={message}
            onName={setName}
            onMessage={setMessage}
          />
          <CoinToss />
        </div>

        <div className={styles.choose}>
          <fieldset className={styles.rates}>
            <legend>How much?</legend>
            {PRESETS.map((p) => {
              const on = !typed && preset === p.amount;
              return (
                <label key={p.amount}>
                  <input
                    type="radio"
                    name="amount"
                    className={styles.sr}
                    checked={on}
                    onChange={() => pick(p.amount)}
                  />
                  <span className={styles.sum}>
                    {inr(p.amount)}
                    {on && <PenCircle />}
                  </span>
                  <span>{p.who}</span>
                </label>
              );
            })}
            <div className={styles.other}>
              <label htmlFor="otherAmount">or ₹</label>
              <input
                id="otherAmount"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                aria-label="Other amount in rupees"
                value={other}
                onChange={(e) => type(e.target.value)}
              />
            </div>
          </fieldset>

          <p className={styles.reason} aria-live="polite">
            {amount === 1 ? (
              "Just the coin. That counts too."
            ) : amount % 10 === 1 ? (
              <>
                That’s {describe(amount)}. The odd rupee is there so it can’t be
                split in half.
              </>
            ) : (
              <>
                Shagun ends in a 1.{" "}
                <button
                  type="button"
                  className={styles.textButton}
                  onClick={() => type(String(endInOne(amount)))}
                >
                  Make it {inr(endInOne(amount))}
                </button>
              </>
            )}
          </p>

          <button
            type="button"
            className={styles.seal}
            onClick={sealed ? another : seal}
          >
            {sealed ? "Write another" : `Seal it and give ${inr(amount)}`}
          </button>
          <p role="status" className={styles.fine}>
            {sealed ? (
              <>
                <strong>No money was taken.</strong> Payments aren’t connected
                yet, so this is a demo. To give now, write to{" "}
                <a href="mailto:odyssey@iiitd.ac.in">odyssey@iiitd.ac.in</a>.
              </>
            ) : (
              "Where the money goes will be listed here once it is confirmed."
            )}
          </p>
        </div>
      </section>

      <Register entries={entries} name={name} />
    </div>
  );
}
