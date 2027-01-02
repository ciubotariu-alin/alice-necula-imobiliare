import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { guides } from "@/data/neighborhoods";
import { storyIsDraft } from "@/data/caseStudy";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Pagini statice principale.
  const staticPaths: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1.0, freq: "weekly" },
    { path: "/despre", priority: 0.8, freq: "monthly" },
    { path: "/portofoliu", priority: 0.9, freq: "weekly" },
    { path: "/portofoliu/active", priority: 0.8, freq: "weekly" },
    { path: "/portofoliu/vandute", priority: 0.7, freq: "monthly" },
    { path: "/proprietari", priority: 0.8, freq: "monthly" },
    { path: "/servicii", priority: 0.8, freq: "monthly" },
    { path: "/experienta-de-vanzare", priority: 0.7, freq: "monthly" },
    { path: "/situatii", priority: 0.8, freq: "monthly" },
    { path: "/la-distanta", priority: 0.8, freq: "monthly" },
    { path: "/casa-mostenita", priority: 0.8, freq: "monthly" },
    { path: "/casa-cu-teren", priority: 0.8, freq: "monthly" },
    { path: "/vand-si-cumpar", priority: 0.8, freq: "monthly" },
    { path: "/am-incercat-deja", priority: 0.8, freq: "monthly" },
    { path: "/locuiesc-in-casa", priority: 0.8, freq: "monthly" },
    { path: "/discretie", priority: 0.8, freq: "monthly" },
    { path: "/povestile-clientilor", priority: 0.7, freq: "monthly" },
    // Studiul de caz intră în sitemap abia când are toate datele reale.
    ...(storyIsDraft
      ? []
      : [{ path: "/povestile-clientilor/studiu-de-caz-primaverii", priority: 0.7, freq: "monthly" as const }]),
    ...guides.map((slug) => ({ path: `/cartiere/${slug}`, priority: 0.8, freq: "monthly" as const })),
    { path: "/recenzii", priority: 0.6, freq: "weekly" },
    { path: "/intrebari-frecvente", priority: 0.6, freq: "monthly" },
    { path: "/blog", priority: 0.7, freq: "weekly" },
    { path: "/contact", priority: 0.6, freq: "yearly" },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: now,
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  // Articole de blog (dinamice, editabile din CMS).
  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.date ? new Date(post.date) : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries];
}
