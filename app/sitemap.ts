"use server";

import { WORDS } from "@/assets/database/database";

const URL = "https://angolino.freddydanilo.com/";
const date = new Date(2024, 10, 4);

export default async function sitemap() {
  try {
    const staticPages = [
      {
        url: "https://angolino.freddydanilo.com",
        lastModified: date,
        changeFrequency: "yearly",
        priority: 1,
      },
      {
        url: URL + "privacy-policy",
        lastModified: date,
        changeFrequency: "yearly",
        priority: 0.8,
      },
      {
        url: URL + "terms-of-use",
        lastModified: date,
        changeFrequency: "yearly",
        priority: 0.8,
      },
      {
        url: URL + "contact",
        lastModified: date,
        changeFrequency: "yearly",
        priority: 0.8,
      },
      {
        url: URL + "transparency",
        lastModified: date,
        changeFrequency: "yearly",
        priority: 0.8,
      },
      {
        url: URL + "about-us",
        lastModified: date,
        changeFrequency: "yearly",
        priority: 0.8,
      },
    ];

    const words = WORDS.map(({ word }) => ({
      url: URL + "word/" + word,
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const allpages = [...staticPages, ...words];

    return allpages;
  } catch (error) {
    console.log(error);
    return [];
  }
}
