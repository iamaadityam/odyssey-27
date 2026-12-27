"use client";

import { useState } from "react";
import CoinToss from "./CoinToss";
import Lifafa from "./Lifafa";
import Register, { type Entry } from "./Register";
import { describe, endInOne, inr } from "./money";
import styles from "./shagun.module.css";

const FEST = "https://odc27.netlify.app";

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

export default function ShagunClient() {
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
    setEntries((list) => [
      ...list,
      { name: name.trim(), message: message.trim(), amount },
    ]);
    setSealed(true);
  };

  const another = () => {
    setName("");
    setMessage("");
    setSealed(false);
  };

  return (
    <>
      <header className={styles.nav}>
        <a href={`${FEST}/`} className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/odyssey-logo.webp" alt="" width={797} height={851} />
          Odyssey ’27
        </a>
        <nav aria-label="Main">
          <a href={`${FEST}/schedule`}>Schedule</a>
          <a href={`${FEST}/events`}>Events</a>
          <a href={`${FEST}/sponsors`}>Sponsors</a>
          <a href={`${FEST}/team`}>Team</a>
          <a href={`${FEST}/contact`}>Contact</a>
          <a href="#top" aria-current="page">
            Donate
          </a>
        </nav>
        <a href={`${FEST}/passes`} className={styles.passes}>
          Passes
        </a>
      </header>

      <main id="top">
        <section className={styles.give}>
          <div className={styles.choose}>
            <h1>Shagun ka lifafa</h1>
            <p>Every wedding has one. This one goes to people who need it.</p>

            <fieldset className={styles.rates}>
              <legend>How much?</legend>
              {PRESETS.map((p) => {
                const on = !typed && preset === p.amount;
                return (
                  <label key={p.amount}>
                    <input
                      type="radio"
                      name="amount"
                      className="sr-only"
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
                  That’s {describe(amount)}. The odd rupee is there so it can’t
                  be split in half.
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
          </div>

          <div>
            <Lifafa
              amount={amount}
              sealed={sealed}
              name={name}
              message={message}
              onName={setName}
              onMessage={setMessage}
            />

            <div className={styles.sealRow}>
              {sealed ? (
                <button type="button" className={styles.seal} onClick={another}>
                  Write another
                </button>
              ) : (
                <button type="button" className={styles.seal} onClick={seal}>
                  Seal it and give {inr(amount)}
                </button>
              )}
              <p role="status">
                {sealed ? (
                  <>
                    <strong>No money was taken.</strong> Payments aren’t
                    connected yet, so this is a demo. To give now, write to{" "}
                    <a href="mailto:odyssey@iiitd.ac.in">odyssey@iiitd.ac.in</a>
                    .
                  </>
                ) : (
                  "Where the money goes will be listed here once it is confirmed."
                )}
              </p>
            </div>

            <CoinToss />
          </div>
        </section>

        <Register entries={entries} name={name} />
      </main>

      <footer className={styles.footer}>
        <div>
          <p className={styles.footerBrand}>Band Baaja Odyssey</p>
          <p>
            IIIT-Delhi, Okhla Phase III, New Delhi
            <br />
            Dates revealing soon
          </p>
          <p>
            <a href="mailto:odyssey@iiitd.ac.in">odyssey@iiitd.ac.in</a>
            <br />
            <a
              href="https://instagram.com/iiitdodyssey"
              target="_blank"
              rel="noreferrer"
            >
              @iiitdodyssey
            </a>
          </p>
        </div>
        <div>
          <h2>The fest</h2>
          <a href={`${FEST}/`}>Home</a>
          <a href={`${FEST}/events`}>Events</a>
          <a href={`${FEST}/schedule`}>Schedule</a>
        </div>
        <div>
          <h2>The functions</h2>
          <a href={`${FEST}/passes`}>Passes</a>
          <a href="#top">Shagun</a>
          <a href={`${FEST}/sponsors`}>Sponsors</a>
        </div>
        <div>
          <h2>The family</h2>
          <a href={`${FEST}/team`}>Team</a>
          <a href={`${FEST}/contact`}>Contact</a>
        </div>
      </footer>
    </>
  );
}
