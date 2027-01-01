import pressData from "../../content/press.json";
import { videoEmbed } from "@/lib/embed";
import PressFeature from "./PressFeature";

type PressItem = { title: string; kind?: string; source?: string; url: string; image?: string };

// Editabile din /admin: „Alice în media”. Prima apariție este cea mare.
const [main, ...others] = ((pressData.items ?? []) as PressItem[]).filter((p) => p.title && /^https?:\/\//.test(p.url ?? ""));

export default function Press() {
  if (!main) return null;
  return (
    <section className="section navy">
      <div className="container">
        <h2 className="section-title press-title">
          Alice <em>în media</em>
        </h2>
        <div className={`press ${others.length ? "" : "single"}`}>
          <div>
            <PressFeature title={main.title} url={main.url} image={main.image} embed={videoEmbed(main.url)?.src} />
            <h3>
              <a href={main.url} target="_blank" rel="noreferrer">{main.title}</a>
            </h3>
            {main.source && <p className="press-source">{main.source}</p>}
          </div>
          {others.length > 0 && (
            <ul className="press-list">
              {others.map((p) => (
                <li key={p.url}>
                  <a href={p.url} target="_blank" rel="noreferrer">
                    {p.image && <img src={p.image} alt="" loading="lazy" />}
                    <span>
                      {p.kind && <small>{p.kind}</small>}
                      <b>{p.title}</b>
                      {p.source && <span className="press-source">{p.source}</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
