import type { NoteValue } from "./money";
import styles from "./Shagun.module.css";

// Paper and print colours follow the current series, so the amount is
// recognisable from the strip that sticks out of the envelope.
const COLOURS: Record<NoteValue, { paper: string; print: string; deva: string }> = {
  500: { paper: "#c3c1b0", print: "#565d4f", deva: "५००" },
  200: { paper: "#f7c65b", print: "#94500f", deva: "२००" },
  100: { paper: "#c3b2da", print: "#574487", deva: "१००" },
  50: { paper: "#8fcbdc", print: "#1d5f77", deva: "५०" },
  20: { paper: "#d6d98a", print: "#666a1c", deva: "२०" },
  10: { paper: "#c79d78", print: "#5e3a20", deva: "१०" },
};

function wave(row: number) {
  let d = "";
  for (let x = 0; x <= 300; x += 10) {
    const y = 48 + row * 3.2 + Math.sin(x / 21 + row * 0.55) * (9 - row * 0.5);
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return d;
}
const WAVES = Array.from({ length: 14 }, (_, i) => wave(i));

export default function Note({ value }: { value: NoteValue }) {
  const { paper, print, deva } = COLOURS[value];
  return (
    <svg viewBox="0 0 300 132" aria-hidden="true">
      <rect width="300" height="132" fill={paper} />
      <g fill="none" stroke={print} strokeWidth=".7" opacity=".5">
        {WAVES.map((d) => (
          <path key={d.slice(0, 24)} d={d} />
        ))}
      </g>
      <rect x="118" width="54" height="132" fill="#fff" opacity=".32" />
      <rect
        x="5"
        y="5"
        width="290"
        height="122"
        fill="none"
        stroke={print}
        strokeWidth=".9"
      />
      <g fill={print}>
        <path d="M206 0h3.4v132H206z" opacity=".75" />
        <text x="14" y="31" fontSize="23" className={styles.hindiFigure}>
          {deva}
        </text>
        <text x="286" y="31" fontSize="24" textAnchor="end" className={styles.figure}>
          ₹{value}
        </text>
        <text x="14" y="118" fontSize="34" className={styles.figure}>
          {value}
        </text>
      </g>
    </svg>
  );
}
