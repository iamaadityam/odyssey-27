# shagun

The donate page for the Band Baaja Odyssey site, built around a real shagun ka lifafa. Next.js, no extra dependencies.

- **Pick an amount:** the matching notes stick out of the lifafa. If the amount doesn't end in 1, the page suggests the next one that does.
- **Sign it:** the name and message are written on the envelope itself, in English or Hindi.
- **Seal it:** the flap closes and the lifafa is written into the register below.
- **In kind:** blood, plants and clothes are entries in the same register.
- **For fun:** try to peel the ₹1 coin off, or throw coins for the kids and pick them up.

**Payments are not connected.** Sealing a lifafa takes no money, and register entries are lost on refresh.

## Where things are

| File                          | What it does                                      |
| ----------------------------- | ------------------------------------------------- |
| `components/ShagunClient.tsx` | The page: nav, amounts, footer                    |
| `components/Lifafa.tsx`       | The envelope, the coin and the signature fields   |
| `components/Register.tsx`     | The register and the three drives                 |
| `components/CoinToss.tsx`     | The coin game                                     |
| `components/money.ts`         | Splits an amount into notes, formats rupees       |
| `public/`                     | Paisley, paper pattern, fest logo and elephant    |

The page is served at both `/` and `/shagun`.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
