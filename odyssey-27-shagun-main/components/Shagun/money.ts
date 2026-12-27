export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

const NOTE_VALUES = [500, 200, 100, 50, 20, 10] as const;
export type NoteValue = (typeof NOTE_VALUES)[number];

/** Split an amount into the notes you would actually put in the lifafa. */
export function breakdown(amount: number) {
  let left = amount;
  const notes: { value: NoteValue; count: number }[] = [];
  for (const value of NOTE_VALUES) {
    const count = Math.floor(left / value);
    if (count) notes.push({ value, count });
    left -= count * value;
  }
  return { notes, coins: left };
}

const WORDS = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

export function describe(amount: number) {
  const { notes, coins } = breakdown(amount);
  const parts = notes.map(
    ({ value, count }) =>
      `${WORDS[count] ?? count} ₹${value} ${count === 1 ? "note" : "notes"}`
  );
  if (coins === 1) parts.push("the coin");
  if (coins > 1) parts.push(`₹${coins} in coins`);
  const last = parts.pop();
  return parts.length ? `${parts.join(", ")} and ${last}` : last ?? "";
}

/** The next amount up that ends in a 1. */
export const endInOne = (n: number) => n + ((11 - (n % 10)) % 10);
