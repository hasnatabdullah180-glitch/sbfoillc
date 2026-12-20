import { SITE } from "@/lib/site";

export default function sitemap() {
  const paths = [
    "",
    "/about",
    "/our-business",
    "/wholesale-ecommerce",
    "/business-consulting",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];
  return paths.map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: p === "" ? 1 : 0.7,
  }));
}
