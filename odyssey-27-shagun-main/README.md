# shagun

The `/shagun/` page for odyssey.iiitd.edu.in, built around a real shagun ka lifafa. It uses the site's own lettering, colours, type scale and art, and needs no extra packages.

- **Pick an amount:** the matching notes stick out of the lifafa. If the amount doesn't end in 1, the page suggests the next one that does.
- **Sign it:** the name and message are written on the envelope itself.
- **Seal it:** the flap closes and the lifafa is written into the register below.
- **In kind:** blood, plants and clothes are entries in the same register.
- **For fun:** try to peel the ₹1 coin off, or throw coins for the kids and pick them up.

**Payments are not connected.** Sealing a lifafa takes no money, and register entries are lost on refresh.

## Put it on the site

1. Copy `components/Shagun` into the site.
2. Copy `public/img/kairi.svg` and `public/img/buti.svg` into the site's `/img`.
3. On the donate page, replace everything between the page title and the rooftops with `<Shagun />`:

```tsx
import Shagun from "@/components/Shagun";

<Shagun onSeal={({ name, message, amount }) => startPayment(amount)} />
```

`onSeal` is optional. When payments are ready, start them there and update the "No money was taken" text in `Shagun.tsx`.

It expects the site's CSS variables (`--cream`, `--ivory`, `--field`, `--gold`, `--ink`, `--rani`, `--brown`, `--gutter`, `--out`) and its DM Sans and Caveat fonts.

## Run the demo

```bash
npm install
npm run dev
```

Then open http://localhost:3000/shagun. The files in `app/` copy the site's frame so the page can be seen in place. The background art loads from odyssey.iiitd.edu.in, so the demo needs a connection.
