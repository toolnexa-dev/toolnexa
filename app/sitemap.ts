import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://toolnexa-kappa.vercel.app",
      lastModified: new Date(),
    },
    {
      url: "https://toolnexa-kappa.vercel.app/about",
      lastModified: new Date(),
    },
    {
      url: "https://toolnexa-kappa.vercel.app/contact",
      lastModified: new Date(),
    },
    {
      url: "https://toolnexa-kappa.vercel.app/privacy",
      lastModified: new Date(),
    },
    {
      url: "https://toolnexa-kappa.vercel.app/terms",
      lastModified: new Date(),
    },
  ];
}