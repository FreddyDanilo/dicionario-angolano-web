import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

const config: Config = {
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/$1" },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  watchman: false,
};

/*
 * `jose` v6 ships ESM only.
 *
 * Ten suites import hooks that reach `lib/auth.ts`
 * (use-search -> use-search-suggestions -> word.actions -> auth-server -> auth
 *  -> jose), and Jest aborted each one with "Unexpected token 'export'" before
 * running a single assertion — the suites never actually executed.
 *
 * `next/jest` hardcodes a leading `/node_modules/` ignore pattern and only lets
 * custom config APPEND to it (see next/dist/build/jest/jest.js). Appending a
 * negated pattern has no effect because the first match wins, so the resolved
 * config has to be rewritten after the fact.
 */
const ESM_PACKAGES_TO_TRANSFORM = [
  "jose",
  "@panva",
  "sanitize-html",
  "dom-serializer",
  "domelementtype",
  "domhandler",
  "domutils",
  "entities",
  "htmlparser2",
];

const nextJestConfig = createJestConfig(config);

export default async (): Promise<Config> => {
  const resolved = await nextJestConfig();

  return {
    ...resolved,
    transformIgnorePatterns: [
      `/node_modules/(?!.*(${ESM_PACKAGES_TO_TRANSFORM.join("|")}))`,
      // CSS modules are mocked, so they never need transforming.
      "^.+\\.module\\.(css|sass|scss)$",
    ],
  };
};
