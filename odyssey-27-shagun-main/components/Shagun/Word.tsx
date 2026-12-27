import { KERN, LETTERS } from "./letters";
import styles from "./Shagun.module.css";

/** A word in the fest's hand-drawn lettering. Sized by font-size, like text. */
export default function Word({ children }: { children: string }) {
  return (
    <span className={styles.word}>
      <span className={styles.sr}>{children}</span>
      {children.split(" ").map((part, n) => {
        let x = 0;
        const glyphs = [...part].map((c, i) => {
          const at = x;
          const next = part[i + 1];
          x += next ? LETTERS[c].next + (KERN[c + next] ?? 0) : LETTERS[c].end;
          return <path key={i} transform={`translate(${at} 0)`} d={LETTERS[c].d} />;
        });
        return (
          <svg
            key={n}
            aria-hidden="true"
            viewBox={`-20 -420 ${x + 40} 1300`}
            style={{ width: `${(x + 40) / 1000}em` }}
            fillRule="evenodd"
          >
            {glyphs}
          </svg>
        );
      })}
    </span>
  );
}
