import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch the same CSV
  const csv = await fetch(
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSn9v2PxPHa7QZM8oDj3YLFQr3yRcn5msOayIF0xJF13CkJtNZVYV5hCEGNfwlTij0o1ltC6xqB1lL6/pub?output=csv"
  ).then((r) => r.text());

  const rows = csv.split("\n").slice(1);
  const products = rows.map((l) => l.split(","));

  const productUrls = products.map((row) => ({
    url: `https://YOURDOMAIN.com/product/${row[2]}`, // SKU column
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Generate category URLs
  const categorySlugs = [...new Set(products.map((r) => r[1].toLowerCase().replace(/\s+/g, "-")))];
  const categoryUrls = categorySlugs.map((slug) => ({
    url: `https://YOURDOMAIN.com/category/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Add static pages too
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: "https://YOURDOMAIN.com",
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
  ];

  return [...staticPages, ...productUrls, ...categoryUrls];
}
