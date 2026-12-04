import { getRandomWordsPool } from "@/domains/dictionary/data-access/word.queries";
import { RandomWord } from "./random-word";

/**
 * Server Component wrapper for RandomWord.
 * Use inside "use client" components that cannot call server functions directly.
 *
 * Fetches the word pool on the server (no extra request) and passes it as a prop
 * to the Client Component, which picks one randomly in the browser.
 */
export async function RandomWordServer() {
  const pool = getRandomWordsPool(30);
  return <RandomWord pool={pool} />;
}
