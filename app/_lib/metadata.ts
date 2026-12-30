import type { Metadata } from "next";
import { SITE_NAME } from "./site";

// Derive each sharing card from its own page, including nested dynamic routes.
export function pageMetadata(input: Metadata): Metadata {
  const og = input.openGraph;
  if (!og) return input;
  return {
    ...input,
    openGraph: { type: "website", locale: "fr_MA", siteName: SITE_NAME, ...og },
    twitter: {
      card: "summary_large_image",
      title: og.title,
      description: og.description ?? input.description ?? undefined,
      images: og.images,
      ...input.twitter,
    },
  };
}
