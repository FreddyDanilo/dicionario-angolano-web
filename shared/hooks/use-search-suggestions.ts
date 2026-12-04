import { useState, useEffect } from "react";
import { getSearchSuggestions } from "@/domains/dictionary/actions/word.actions";

/**
 * `enabled` lets a caller switch the dropdown off entirely — the navbar field
 * does that inside the blog, where dictionary word suggestions would point
 * readers at unrelated pages.
 */
export function useSearchSuggestions(query: string, enabled = true) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      if (query.trim().length >= 2) {
        setIsLoading(true);
        try {
          const results = await getSearchSuggestions(query.trim());
          setSuggestions(results);
        } catch (error) {
          console.error("Failed to fetch suggestions:", error);
          setSuggestions([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, enabled]);

  return { suggestions, isLoading };
}
