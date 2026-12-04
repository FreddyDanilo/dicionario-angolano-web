import "@testing-library/jest-dom";

/**
 * Web-platform globals that jsdom does not provide.
 *
 * `lib/auth.ts` uses `jose` for JWT signing/verification, and jose relies on
 * `TextEncoder`/`TextDecoder` (and WebCrypto). Without these, any suite that
 * reaches the auth module dies with "TextEncoder is not defined" before a
 * single assertion runs.
 */
import { TextDecoder, TextEncoder } from "node:util";
import { webcrypto } from "node:crypto";

class JSDOMTextEncoder extends TextEncoder {
  encode(input?: string): Uint8Array {
    const buf = super.encode(input);
    return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
  }
}

Object.assign(globalThis, { TextEncoder: JSDOMTextEncoder, TextDecoder });

if (typeof globalThis.structuredClone === "undefined") {
  globalThis.structuredClone =
    typeof structuredClone !== "undefined"
      ? structuredClone
      : (val: unknown) => JSON.parse(JSON.stringify(val));
}

if (typeof globalThis.crypto === "undefined" || !globalThis.crypto.subtle) {
  Object.defineProperty(globalThis, "crypto", {
    value: webcrypto,
    configurable: true,
  });
}

/**
 * Server-only Next.js APIs.
 *
 * Client hooks (use-suggestion-form, use-newsletter-form) import server
 * actions, which import `next/cache` and `next/headers`. Those modules build
 * on the WHATWG `Request`/`Response` globals, which the jsdom environment does
 * not provide, so the suites died with "Request is not defined" before running
 * a single assertion.
 *
 * Mocking them is also the correct testing boundary: a unit test of a hook
 * should not exercise cache revalidation or read real cookies.
 */
jest.mock("next/cache", () => ({
  revalidatePath: jest.fn(),
  revalidateTag: jest.fn(),
  // `unstable_cache(fn, keys, opts)` returns a callable.
  unstable_cache: (fn: unknown) => fn,
  unstable_noStore: jest.fn(),
}));

jest.mock("next/headers", () => ({
  cookies: jest.fn(async () => ({
    get: jest.fn(),
    getAll: jest.fn(() => []),
    set: jest.fn(),
    delete: jest.fn(),
  })),
  headers: jest.fn(async () => new Headers()),
}));
