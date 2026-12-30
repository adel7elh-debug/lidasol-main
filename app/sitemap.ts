import { sectors } from "./_data/sectors";
import { benefits } from "@/app/_data/benefits";
import { families } from "@/app/_data/catalogue";
import type { MetadataRoute } from "next";
import { servicePaths } from "@/app/_data/services";
import { trainings } from "@/app/_data/trainings";
import { trainingAxes } from "@/app/_data/trainingAxes";
import { blogPosts } from "@/app/_data/blog";
import { absoluteUrl, SHOW_REALISATIONS } from "@/app/_lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "prestations/daf-externalise", "diagnostic-180", "secteurs", ...sectors.map(s=>"secteurs/"+s.slug), "iso", "formation", "formation/inscription", "a-propos", "a-propos/adel-el-haddioui", "a-propos/methodologie", ...(SHOW_REALISATIONS ? ["realisations"] : []), "contact"];
  const paths = [...staticPaths, ...benefits.map(item=>item.href.slice(1)), ...families.map(item=>item.href.slice(1)), ...servicePaths, ...trainingAxes.map((axis) => `formation/${axis.slug}`), ...trainings.map((training) => `formation/${training.slug}`)];
  const pages = paths.map((path) => ({ url: absoluteUrl(`/${path}`), changeFrequency: (path ? "monthly" : "weekly") as "monthly" | "weekly", priority: path ? 0.75 : 1 }));
  const blogPages = [
    { url: absoluteUrl("/blog"), lastModified: blogPosts[0].publishedAt, changeFrequency: "weekly" as const, priority: 0.85 },
    ...blogPosts.map((post) => ({ url: absoluteUrl(`/blog/${post.slug}`), lastModified: post.publishedAt, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
  return [...pages, ...blogPages];
}
