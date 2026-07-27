import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://toolnexa.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/pdf`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/image`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/text`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/developer`,
      lastModified: new Date(),
    },
  ];
}