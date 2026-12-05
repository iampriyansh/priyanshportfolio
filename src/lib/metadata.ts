import type { Metadata } from "next"
import { site } from "@/data/site"

export function socialMetadata(title: string, description: string, url: string): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: site.fullName,
      title,
      description,
      url,
      images: [{ url: "/social-card.png", width: 1200, height: 630, alt: site.fullName + " portfolio" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/social-card.png"] },
  }
}
