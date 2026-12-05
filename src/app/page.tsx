import type { Metadata } from "next"
import { Home } from "@/components/Home"
import { JsonLd } from "@/components/JsonLd"
import { site } from "@/data/site"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

const homeUrl = new URL("/", site.url).href
const personId = homeUrl + "#person"
const websiteId = homeUrl + "#website"

const profile = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: homeUrl,
      name: site.fullName,
      alternateName: site.fullName + " Portfolio",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": homeUrl + "#profile",
      url: homeUrl,
      name: site.fullName + " — Developer Portfolio",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.fullName,
      url: homeUrl,
      jobTitle: site.primaryRole,
      description: site.summary,
      homeLocation: { "@type": "Place", name: site.location },
      sameAs: Object.values(site.socials).map(({ href }) => href),
    },
  ],
}

export default function Page() {
  return <><JsonLd data={profile} /><Home /></>
}
