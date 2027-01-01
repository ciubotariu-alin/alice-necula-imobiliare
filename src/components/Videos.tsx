import videosData from "../../content/videos.json";
import { videoEmbed } from "@/lib/embed";

// Un video fără link valid în CMS nu apare pe site.
export const videos = videosData.items.flatMap((v) => {
  const embed = videoEmbed(v.url);
  return embed ? [{ ...v, embed }] : [];
});

export default function Videos() {
  return videos.map((v) => (
    <div className="video-card" key={v.url}>
      <div className={`video-embed${v.embed.portrait ? " portrait" : ""}`}>
        <iframe
          src={v.embed.src}
          title={v.label}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="vc-label">{v.label}</div>
    </div>
  ));
}
