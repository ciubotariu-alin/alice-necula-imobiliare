"use client";

import { useEffect, useRef, useState } from "react";
import type { Chapter } from "@/data/caseStudy";

// Poziția ferestrelor; fiecare capitol aprinde una, iar ultimul deschide ușa.
const WINDOWS = [
  [96, 212],
  [264, 212],
  [96, 128],
  [180, 128],
  [264, 128],
];

/** Povestea casei: desenul rămâne pe ecran și se luminează pe măsură ce citești. */
export default function HouseStory({ chapters }: { chapters: Chapter[] }) {
  const [step, setStep] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const items = Array.from(list.current?.children ?? []);
      const line = window.innerHeight * 0.62;
      const passed = items.filter((el) => el.getBoundingClientRect().top < line).length;
      setStep(passed);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const open = step >= chapters.length;

  return (
    <div className="story">
      <div className="story-stage" aria-hidden="true">
        <svg viewBox="0 0 400 340" className={open ? "house open" : "house"}>
          <circle className="moon" cx="332" cy="54" r="17" />
          <g className="stars-dots">
            <circle cx="48" cy="46" r="1.6" />
            <circle cx="112" cy="26" r="1.2" />
            <circle cx="176" cy="44" r="1.4" />
            <circle cx="262" cy="24" r="1.4" />
            <circle cx="376" cy="104" r="1.3" />
            <circle cx="24" cy="112" r="1.2" />
          </g>
          <path className="roof" d="M56 108 L92 62 H308 L344 108 Z" />
          <rect className="chimney" x="270" y="40" width="20" height="26" />
          <rect className="wall" x="68" y="108" width="264" height="188" />
          <rect className="trim" x="62" y="104" width="276" height="7" />
          <rect className="trim" x="68" y="194" width="264" height="3" />
          {WINDOWS.map(([x, y], i) => (
            <g key={i} className={step > i ? "win lit" : "win"}>
              <rect className="glow" x={x - 9} y={y - 9} width="58" height="70" rx="6" />
              <rect className="pane" x={x} y={y} width="40" height="52" />
              <path className="bars" d={`M${x + 20} ${y} V${y + 52} M${x} ${y + 20} H${x + 40}`} />
            </g>
          ))}
          <path className="light" d="M178 296 H222 L262 340 H138 Z" />
          <rect className="doorway" x="178" y="222" width="44" height="74" />
          <g className="door">
            <rect x="178" y="222" width="44" height="74" />
            <circle cx="214" cy="262" r="2.4" />
          </g>
          <path className="tree" d="M34 296 V236 M34 262 L22 248 M34 254 L46 240" />
          <circle className="leaf" cx="34" cy="218" r="26" />
          <path className="tree" d="M370 296 V246" />
          <circle className="leaf" cx="370" cy="228" r="21" />
          <path className="ground" d="M0 296 H400" />
        </svg>
      </div>

      <div className="story-chapters" ref={list}>
        {chapters.map((c, i) => (
          <article key={c.title} className="chapter">
            <span className="chapter-num">{i + 1}</span>
            <h2>{c.title}</h2>
            {c.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="chapter-alice">
              <strong>Ce a făcut Alice</strong>
              {c.alice}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
