import { Metadata } from "next";
import { getStandardMetadata } from "@/shared/helpers/seo";
import { getBlogSearchResults } from "@/domains/blog/actions/post.actions";
import { BlogSearchContent } from "./components/blog-search-content";
import { RandomWordServer } from "@/domains/dictionary/presentation/random-word-server";

interface Props {
  searchParams: Promise<{ query?: string }>;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const [{ query }, { lang }] = await Promise.all([
    props.searchParams,
    props.params,
  ]);

  const isPt = lang !== "en";
  const trimmed = (query ?? "").trim();

  // `noindex, follow`: search pages must not compete with the articles
  // themselves, but crawlers should still follow the links to those articles.
  // The canonical is locale-prefixed and deliberately excludes the query
  // string — the previous version put `?query=` in the canonical.
  return getStandardMetadata({
    lang,
    title: trimmed
      ? isPt
        ? `Resultados para "${trimmed}" — Blog`
        : `Results for "${trimmed}" — Blog`
      : isPt
        ? "Pesquisar no blog"
        : "Search the blog",
    description: trimmed
      ? isPt
        ? `Artigos do blog do Dicionário Angolano que correspondem a "${trimmed}".`
        : `Dicionário Angolano blog articles matching "${trimmed}".`
      : isPt
        ? "Pesquise artigos sobre cultura, história e língua angolana no blog do Dicionário Angolano."
        : "Search articles about Angolan culture, history and language on the Dicionário Angolano blog.",
    url: `https://dicionarioangolano.com/${lang}/blog/search`,
    noindex: true,
  });
}

export default async function BlogSearchPage(props: Props) {
  const { query } = await props.searchParams;
  const results = query ? await getBlogSearchResults(query) : [];

  return <BlogSearchContent query={query || ""} results={results} randomWordSlot={<RandomWordServer />} />;
}
