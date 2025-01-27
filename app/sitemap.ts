"use server";

import { getCategories } from "@/data-access/get-categories";
import { getWords } from "@/data-access/get-words";

const URL = process.env.NEXT_PUBLIC_URL!;
const URL_NAKED = process.env.NEXT_PUBLIC_URL_NAKED!;
const date = new Date(2025, 0, 27);

export default async function sitemap() {
  const { words } = getWords();
  const { categories } = getCategories();

  try {
    const staticPages = [
      {
        url: URL_NAKED,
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
      ,
      {
        url: URL + "words",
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

    const allWords = words.map(({ word }) => ({
      url: URL + "word/" + word,
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const allCategories = categories.map((category) => ({
      url: URL + "category/" + category,
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const allpages = [...staticPages, ...allWords, ...allCategories];

    return allpages;
  } catch (error) {
    console.log(error);
    return [];
  }
}
