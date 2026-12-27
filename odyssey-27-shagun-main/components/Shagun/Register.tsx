"use client";

import { useState } from "react";
import Word from "./Word";
import { inr } from "./money";
import styles from "./Shagun.module.css";

export type Entry = { name: string; message: string; amount: number };

const DRIVES = [
  {
    id: "blood",
    text: "Give an hour and a unit at the blood donation camp on campus.",
  },
  {
    id: "plants",
    text: "Join the plantation drive and leave a tree behind.",
  },
  {
    id: "clothes",
    text: "Bring clean clothes and books for the collection drive with Goonj.",
  },
];

const BLANK_LINES = 8;

export default function Register({
  entries,
  name,
}: {
  entries: Entry[];
  name: string;
}) {
  const [pledged, setPledged] = useState<Record<string, boolean>>({});
  const used = entries.reduce((n, e) => n + (e.message ? 2 : 1), 0);

  return (
    <section className={styles.register} aria-labelledby="registerTitle">
      <div className={styles.registerIntro}>
          <h2 id="registerTitle">
            <Word>the register</Word>
          </h2>
          <p>
            At every wedding, somebody’s uncle sits near the door with a
            notebook and writes down who gave what. This is that notebook.
          </p>
      </div>

      <div className={styles.book}>
        <div className={styles.page}>
          <h3>
            <Word>cash</Word>
          </h3>
          <table className={styles.cash}>
            <thead>
              <tr>
                <th scope="col">No.</th>
                <th scope="col">Name</th>
                <th scope="col">Amount</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((e, i) => (
                <tr key={i} className={styles.written}>
                  <td>{i + 1}</td>
                  <td>
                    {e.name || "A well-wisher"}
                    {e.message && <span>{e.message}</span>}
                  </td>
                  <td>{inr(e.amount)}</td>
                </tr>
              ))}
              {entries.length === 0 && (
                <tr>
                  <td />
                  <td colSpan={2} className={styles.emptyLine}>
                    Seal a lifafa and it gets written here.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div
            className={styles.blankLines}
            aria-hidden="true"
            style={{
              height: `calc(var(--rule) * ${Math.max(1, BLANK_LINES - Math.max(used, 1))})`,
            }}
          />
        </div>

        <div className={styles.page}>
          <h3>
            <Word>in kind</Word>
          </h3>
          <ul className={styles.kind}>
            {DRIVES.map((d) => (
              <li key={d.id}>
                <h4>
                  <Word>{d.id}</Word>
                </h4>
                <p>
                  {d.text} <em>Date to be announced.</em>
                </p>
                <div className={styles.pledge}>
                  {pledged[d.id] && (
                    <span className={styles.signature}>
                      {name.trim() || "Me"}
                    </span>
                  )}
                  <button
                    type="button"
                    className={styles.textButton}
                    aria-pressed={Boolean(pledged[d.id])}
                    aria-label={`I’m in for ${d.id}`}
                    onClick={() =>
                      setPledged((p) => ({ ...p, [d.id]: !p[d.id] }))
                    }
                  >
                    {pledged[d.id] ? "Cross out" : "I’m in"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
