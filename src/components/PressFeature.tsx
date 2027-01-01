"use client";

import { useState } from "react";

type Props = { title: string; url: string; image?: string; embed?: string };

/** Imaginea apariției principale. Un video pornește pe loc; un articol se deschide în altă filă. */
export default function PressFeature({ title, url, image, embed }: Props) {
  const [playing, setPlaying] = useState(false);

  if (embed && playing) {
    return (
      <div className="press-media">
        <iframe
          src={`${embed}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="press-media"
      aria-label={embed ? `Pornește videoclipul: ${title}` : title}
      onClick={(e) => {
        if (!embed || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        setPlaying(true);
      }}
    >
      {image && <img src={image} alt="" loading="lazy" />}
      {embed && <span className="press-play" />}
    </a>
  );
}
