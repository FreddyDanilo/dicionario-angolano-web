"use server";

import { getCategories } from "@/data-access/get-categories";
import { getWords } from "@/data-access/get-words";
import { prisma } from "@/prisma/db";

const URL = process.env.NEXT_PUBLIC_URL;
const URL_NAKED = process.env.NEXT_PUBLIC_URL_NAKED;
const date = new Date(2025, 3, 19);

export default async function sitemap() {
  const { words } = getWords();
  const { categories } = getCategories();

  try {
    const staticPages = [
      {
        url: URL_NAKED,
        lastModified: date,
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        url: URL + "privacy-policy",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "words",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "terms-of-use",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "contact",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "transparency",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "about-us",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "disclaimer",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "blog",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "quiz",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
      {
        url: URL + "word",
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      },
    ];

    const allWords = words.map(({ word }) => ({
      url: URL + "word/" + word,
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const allPosts = (await prisma.post.findMany()).map((post) => ({
      url: URL + "blog/" + post.slug,
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const allPostsCategories = (await prisma.category.findMany()).map(
      (category) => ({
        url: URL + "blog/categories/" + category.slug,
        lastModified: date,
        changeFrequency: "weekly",
        priority: 0.8,
      }),
    );

    const allCategories = categories.map((category) => ({
      url: URL + "category/" + category,
      lastModified: date,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    const allpages = [
      ...staticPages,
      ...allWords,
      ...allCategories,
      ...allPosts,
      ...allPostsCategories,
    ];

    return allpages;
  } catch (error) {
    console.log(error);
    return [];
  }
}
