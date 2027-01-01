"use client";

import { useState } from "react";

const MAX_WORDS = 30;

/** Textul unei recenzii: cel mult 30 de cuvinte, restul la „mai mult”. */
export default function ReviewText({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const words = text.trim().split(/\s+/);
  const long = words.length > MAX_WORDS;
  const short = words.slice(0, MAX_WORDS).join(" ").replace(/[\s.,;:!?–-]+$/, "");

  return (
    <p className="review-text">
      {long && !open ? `${short}… ` : `${text.trim()} `}
      {long && (
        <button type="button" className="review-more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          {open ? "mai puțin" : "mai mult"}
        </button>
      )}
    </p>
  );
}
