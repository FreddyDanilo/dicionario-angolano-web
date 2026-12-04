import Script from "next/script";

const ADSENSE_CLIENT = "ca-pub-2085200373687174";

/**
 * AdSense loader.
 *
 * WHY IT IS NOT A RAW `<script async>` ANYWHERE IN THE JSX
 * -------------------------------------------------------
 * React 19 automatically HOISTS any `<script>` with `src`/`async` into
 * `<head>`, wherever you place it in the tree - so moving it between <head>
 * and <body> changes nothing. Once the loader executes it injects its own
 * `<script>` tags into `<head>`, and because React hydrates `<head>`
 * positionally, a server-rendered script there gets matched against an
 * AdSense-injected element. That is exactly the
 * "tree hydrated but some attributes ... didn't match" error this component
 * used to cause.
 *
 * `next/script` with `strategy="afterInteractive"` is injected by Next's
 * runtime on the client instead of being part of the server-rendered head, so
 * React has no expectation to violate. The project already loads Google
 * Analytics the same way, with no hydration issues.
 *
 * TIMING: this does not cost revenue. Ad slots are pushed to `adsbygoogle`
 * only when they approach the viewport (IntersectionObserver, 400px ahead in
 * `AdSlot`), so the loader is always ready well before an ad is requested.
 * Loading it a few hundred milliseconds later has no effect on viewability.
 */
export function AdSenseScript() {
  return (
    <Script
      id="adsbygoogle-init"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
    />
  );
}
