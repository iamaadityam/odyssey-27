"use client";

import { useEffect, useState, type ReactNode } from "react";
import Word from "@/components/Shagun/Word";
import { WORDMARK } from "./wordmark";

// Demo only: a copy of the frame odyssey.iiitd.edu.in puts around this page.
const SITE = "https://odyssey.iiitd.edu.in";

const NAV = [
  ["schedule", "/schedule/"],
  ["events", "/events/"],
  ["sponsors", "/sponsors/"],
  ["team", "/team/"],
  ["contact", "/contact/"],
];

const FOOTER = [
  ["The fest", [["About Odyssey", "/about/"], ["Past Editions", "/past-editions/"], ["Gallery", "/gallery/"]]],
  ["The functions", [["Schedule", "/schedule/"], ["Events", "/events/"], ["Competitions", "/competitions/"], ["Artist Lineup", "/artists/"]]],
  ["Getting here", [["Passes", "/passes/"], ["Accommodation", "/accommodation/"], ["Travel Guide", "/travel/"], ["Campus Map", "/map/"]]],
  ["Play along", [["Treasure Hunt", "/treasure-hunt/"], ["Digital Photo Booth", "/photo-booth/"], ["Merchandise", "/merch/"]]],
  ["The family", [["Organising Team", "/team/"], ["Campus Ambassador", "/campus-ambassador/"], ["Sponsors", "/sponsors/"]]],
  ["Help", [["Contact Us", "/contact/"], ["FAQs", "/faqs/"], ["Terms & Conditions", "/terms/"], ["Refund Policy", "/refunds/"]]],
] as const;

/* eslint-disable @next/next/no-img-element */
export default function SiteShell({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`nav ${scrolled ? "nav-shown" : ""}`}>
        <a className="nav-mark" aria-label="Odyssey home" href={`${SITE}/`}>
          <img src="/img/odyssey-logo.webp" alt="" width="797" height="851" />
        </a>
        <a className="nav-all" href={`${SITE}/`}>
          <Word>menu</Word>
        </a>
        <nav aria-label="Main">
          {NAV.map(([word, path]) => (
            <a key={word} href={SITE + path}>
              <Word>{word}</Word>
            </a>
          ))}
          <a href="#top" aria-current="page">
            <Word>donate</Word>
          </a>
        </nav>
        <a className="nav-pass" href={`${SITE}/passes/`}>
          <Word>passes</Word>
        </a>
      </header>

      <main className="page tint-red" id="top">
        <div className="page-bg" aria-hidden="true">
          <img className="page-sky" src="/img/sky-red.webp" alt="" />
          <div className="page-lines" />
          <img className="rosette rosette-l" src="/img/rosette-red.webp" alt="" />
          <img className="rosette rosette-r" src="/img/rosette-red.webp" alt="" />
        </div>
        <header className="page-head head-centre">
          <img className="flank flank-l flank-elephants" src="/img/elephant.webp" alt="" />
          <img className="flank flank-r flank-elephants" src="/img/elephant.webp" alt="" />
          <h1 className="page-title">
            <Word>donate</Word>
          </h1>
          <p className="page-sub">
            Every wedding has a shagun envelope. This one goes to people who
            need it.
          </p>
        </header>

        {children}

        <div className="rooftops" aria-hidden="true">
          <img src="/img/roofs.webp" alt="" />
          <div className="swirl" />
        </div>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <svg className="footer-mark" viewBox="0 0 1136 383" role="img" aria-label="Band Baaja Odyssey">
            {WORDMARK.map((d) => (
              <path key={d.slice(0, 20)} d={d} fill="currentColor" />
            ))}
          </svg>
          <address>
            <p>
              <strong>Dates</strong>Revealing soon
            </p>
            <p>
              <strong>Venue</strong>IIIT-Delhi, Okhla Phase III, New Delhi
            </p>
            <p>
              <strong>Write to us</strong>
              <a href="mailto:odyssey@iiitd.ac.in">odyssey@iiitd.ac.in</a>
            </p>
            <p>
              <strong>Instagram</strong>
              <a href="https://instagram.com/iiitdodyssey">@iiitdodyssey</a>
            </p>
          </address>
        </div>
        <div className="footer-cols">
          {FOOTER.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <div>
                {links.map(([label, path]) => (
                  <a key={label} href={SITE + path}>
                    {label}
                  </a>
                ))}
              </div>
            </nav>
          ))}
        </div>
      </footer>
    </>
  );
}
