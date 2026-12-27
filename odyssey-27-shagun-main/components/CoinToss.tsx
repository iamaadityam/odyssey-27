"use client";

import { useEffect, useRef, useState } from "react";
import Coin from "./Coin";
import { inr } from "./money";
import styles from "./shagun.module.css";

const SECONDS = 12;

type Falling = { id: number; value: 1 | 5; left: number; secs: number };

function verdict(total: number) {
  if (total === 0) return "Nothing. The other kids were faster.";
  if (total < 30) return `${inr(total)}. The older cousins got the rest.`;
  return `${inr(total)}. You’ve done this at other people’s weddings.`;
}

/** Coins thrown over the baraat, for the kids to pick up. Play money only. */
export default function CoinToss() {
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(false);
  const [left, setLeft] = useState(SECONDS);
  const [total, setTotal] = useState(0);
  const [coins, setCoins] = useState<Falling[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (!playing) return;
    const spawn = setInterval(() => {
      const coin: Falling = {
        id: nextId.current++,
        value: Math.random() < 0.2 ? 5 : 1,
        left: 4 + Math.random() * 88,
        secs: 2.2 + Math.random() * 1.4,
      };
      setCoins((c) => [...c, coin]);
    }, 340);
    const tick = setInterval(() => setLeft((s) => s - 1), 1000);
    const end = setTimeout(() => setPlaying(false), SECONDS * 1000);
    return () => {
      clearInterval(spawn);
      clearInterval(tick);
      clearTimeout(end);
      setCoins([]);
    };
  }, [playing]);

  const start = () => {
    setTotal(0);
    setLeft(SECONDS);
    setPlayed(true);
    setPlaying(true);
  };

  const drop = (id: number) => setCoins((c) => c.filter((x) => x.id !== id));

  return (
    <>
      <p className={styles.toss}>
        <button
          type="button"
          className={styles.textButton}
          onClick={playing ? () => setPlaying(false) : start}
        >
          {playing ? "Stop" : played ? "Throw more" : "Throw coins for the kids"}
        </button>{" "}
        <span role="status">
          {playing
            ? `Pick them up! ${inr(total)}, ${left}s left`
            : played
              ? verdict(total)
              : ""}
        </span>
      </p>

      <div className={styles.shower}>
        {coins.map((c) => (
          <button
            key={c.id}
            type="button"
            tabIndex={-1}
            aria-label={`Pick up ₹${c.value}`}
            className={styles.falling}
            style={{ left: `${c.left}%`, animationDuration: `${c.secs}s` }}
            onPointerDown={() => {
              setTotal((t) => t + c.value);
              drop(c.id);
            }}
            onAnimationEnd={() => drop(c.id)}
          >
            <Coin value={c.value} />
          </button>
        ))}
      </div>
    </>
  );
}
