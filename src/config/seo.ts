import type { Metadata } from "next";
import { SITE_URL } from "./site";

/** Metadáta stránky: title, description, canonical, Open Graph a Twitter karta s absolútnou URL obrázka. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  const image = {
    url: `${SITE_URL}/og-image.jpg`,
    width: 1200,
    height: 630,
    alt: "Iskrivo – elektrikár Bratislava · NONSTOP",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "sk_SK",
      siteName: "Iskrivo",
      url: `${SITE_URL}${path}`,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
