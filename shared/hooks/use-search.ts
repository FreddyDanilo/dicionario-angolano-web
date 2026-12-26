import { useSearchSuggestions } from "./use-search-suggestions";
import { ROUTES } from "@/shared/constants/urls";
import { trackEvent } from "@/shared/helpers/analytics";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

interface Props {
  onSearchSubmit?: () => void;
}

/**
 * Any `/blog` route, in both locales and at any depth (`/pt/blog/algum-post`).
 */
const BLOG_PATH = /(?:^|\/)blog(?:\/|$)/;

export function useSearch({ onSearchSubmit }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");

  /*
   * The navbar field is context aware: inside the blog it searches articles,
   * everywhere else it searches dictionary entries. The blog has no in-page
   * search field precisely because this one takes over there.
   */
  const isBlogContext = BLOG_PATH.test(pathname ?? "");

  const { suggestions, isLoading } = useSearchSuggestions(query, !isBlogContext);

  /*
   * Landing on (or reloading) `/blog/search?query=…` should show the term the
   * results belong to. `window.location.search` is read inside an effect on
   * purpose: calling `useSearchParams()` from the navbar would opt every
   * statically rendered page out of prerendering for want of a Suspense
   * boundary.
   */
  useEffect(() => {
    if (!isBlogContext) return;

    const currentQuery = new URLSearchParams(window.location.search).get(
      "query",
    );
    if (currentQuery) setQuery(currentQuery);
  }, [isBlogContext, pathname]);

  const handleSearchFormSubmit = (event: FormEvent) => {
    event.preventDefault();

    const trimmed = query.trim();
    if (trimmed.length < 2) return;

    trackEvent("search", {
      search_term: trimmed,
      screen: isBlogContext ? "blog" : "dictionary",
    });

    onSearchSubmit?.();

    if (isBlogContext) {
      router.push(
        `${ROUTES.blog}/search?query=${encodeURIComponent(trimmed)}`,
      );
      return;
    }

    router.push(ROUTES.word + `?query=${trimmed}`);
    setQuery("");
  };

  const handleSuggestionClick = (suggestion: string) => {
    trackEvent("search", { search_term: suggestion, screen: "autocomplete" });
    onSearchSubmit?.();
    router.push(ROUTES.word + `/${suggestion}`);
    setQuery("");
  };

  return {
    query,
    setQuery,
    suggestions,
    isLoading,
    isBlogContext,
    handleSearchFormSubmit,
    handleSuggestionClick,
  };
}
