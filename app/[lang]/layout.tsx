import { ConsoleGreeter } from "@/shared/ui/console-greeter";
import { Footer } from "@/shared/ui/footer";
import { GoogleAnalytics } from "@/shared/ui/google-analytics";
import { Navbar } from "@/shared/ui/navbar";
import { ScrollToTop } from "@/shared/ui/scroll-to-top";
import { LanguageProvider } from "@/app/context/language-context";
import { Metadata } from "next";
import { i18n, type Locale } from "@/i18n.config";
import localFont from "next/font/local";
import "../globals.css";
import { AdSenseScript } from "@/shared/ui/ads/adsense-script";
import { serializeJsonLd } from "@/shared/helpers/json-ld";
import { siteOrigin as SITE_ORIGIN } from "@/shared/helpers/seo";
import { imageLicenseFields } from "@/shared/helpers/image-license";
import { notFound } from "next/navigation";

const space_grotesk = localFont({
  src: "../../fonts/SpaceGrotesk-Latin.woff2",
  variable: "--font-space-grotesk",
  weight: "400 700",
  style: "normal",
  preload: true,
  display: "swap",
});

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;

  const isPt = lang === 'pt';

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_URL || "https://dicionarioangolano.com",
    ),
    title: {
      default: isPt
        ? "Dicionário de Português de Angola"
        : "Angolan Portuguese Dictionary",
      template: isPt ? "%s | Dicionário angolano" : "%s | Angolan Dictionary",
    },
    description: isPt
      ? "O maior dicionário online de português angolano, com milhares de palavras e expressões exclusivas de Angola. Explore significados, exemplos de uso, áudio pronúncia e artigos culturais."
      : "The largest online dictionary of Angolan Portuguese, with thousands of words and expressions exclusive to Angola. Explore meanings, usage examples, audio pronunciation, and cultural articles.",
    openGraph: {
      url: "https://dicionarioangolano.com",
      type: "website",
      siteName: isPt ? "Dicionário de Português de Angola" : "Angolan Portuguese Dictionary",
      images: [
        {
          url: "https://dicionarioangolano.com/banner.webp",
          width: 1200,
          height: 630,
          alt: isPt ? "Dicionário de Português de Angola" : "Angolan Portuguese Dictionary",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@freddydanilo",
      images: ["https://dicionarioangolano.com/banner.webp"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "n4QHlQDTt-rq85WoVIZ2pz2zW1PSHnbAHirCK_qJBss",
    },
    icons: {
      // `app/favicon.ico` is picked up automatically by Next, so re-declaring
      // it here produced two identical <link rel="icon"> tags. These are the
      // additional sizes that were missing entirely.
      apple: [{ url: "/android-chrome-192x192.webp", sizes: "192x192" }],
      other: [
        {
          rel: "mask-icon",
          url: "/logo.webp",
        },
      ],
    },
    manifest: `/${lang}/manifest.json`,
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: isPt ? "Dicionário Angolano" : "Angolan Dictionary",
    },
    other: {
      "google-adsense-account": "ca-pub-2085200373687174",
      "facebook-domain-verification": "419iyw08o9il0mqkz3wrm2wz93m6wg",
      "theme-color": "#ffffff",
      "msapplication-TileColor": "#ffffff",
    },
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

import { ToastProvider } from "@/shared/ui/toast/toast-context";

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!i18n.locales.includes(lang as Locale)) {
    notFound();
  }
  const initialLang = lang as Locale;

  const isPtLocale = initialLang === "pt";

  const siteSchema = {
    "@context": "https://schema.org",
    /*
     * Only `Organization` is declared here.
     *
     * 29 pages already render the `SchemaOrg` component, whose "website" branch
     * emits a `WebSite` entity with its own `SearchAction`. Declaring another
     * `WebSite` in the layout duplicated the entity on 15+ pages. Organization
     * is safe: `SchemaOrg` only ever nests it as a `publisher`, never as a
     * top-level node.
     */
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "Dicionário Angolano",
        url: SITE_ORIGIN,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_ORIGIN}/logo.webp`,
          width: 320,
          height: 320,
          /*
           * The site-wide logo is an `ImageObject` too, so it needs the same
           * licence/credit metadata as the page images - Search Console
           * validates every `ImageObject` it finds (WNC-10030322). Declared in
           * the primary locale on purpose: this is one site-level asset, not a
           * translated page, and `SchemaOrg` declares the same file the same way.
           */
          ...imageLicenseFields(i18n.defaultLocale),
        },
        founder: {
          "@type": "Person",
          name: "Freddy Danilo",
          url: "https://freddydanilo.com",
        },
        sameAs: [
          "https://twitter.com/freddydanilo",
          "https://freddydanilo.com",
        ],
      },
    ],
  };

  return (
    <html lang={initialLang}>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title="Dicionário Angolano RSS Feed"
          href="https://dicionarioangolano.com/rss.xml"
        />
        <link
          rel="alternate"
          type="application/atom+xml"
          title="Dicionário Angolano Atom Feed"
          href="https://dicionarioangolano.com/rss.xml"
        />
        {/*
          Connection warm-up for the ad stack lives in <head> (no DOM nodes
          React has to hydrate), while the loader itself is rendered in <body>.

          WHY THE LOADER IS NOT IN <head>:
          React hydrates <head> positionally. Once the AdSense loader runs it
          injects its own <script> tags into <head>, so ANY server-rendered
          <script> React expects to find there gets matched against an AdSense
          element and React throws a hydration mismatch. Keeping the loader in
          <body> avoids the collision; it is still server-rendered and `async`,
          so it starts downloading as soon as the parser reaches it.
        */}
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" />
      </head>
      <body className={space_grotesk.className}>
        {/*
          SCROLL TO THE TOP - must stay the first thing in <body>.

          Browsers save the scroll offset of a history entry and restore it on
          reload / reopen / cross-site back. That offset belongs to a previous
          version of the page (before ads, fonts and lazy images), so when it
          exceeds the new height it is clamped to the bottom: the page opens at
          the wrong end.

          Chrome can apply the restore before an inline script has a chance to
          run, so switching the flag alone does not win that race: the script
          also pins the page to the top while the first layout settles - until
          the reader interacts, for at most two seconds. Then restoration goes
          back to "auto" (on that first interaction or one second after load)
          so the browser keeps saving offsets again: that is what lets
          back/forward return a scrolled list to where the reader left it.
          `ScrollToTop` below is the fallback for browsers without
          `history.scrollRestoration` (Safari/iOS).

          A `back_forward` document load and a fragment that resolves to an
          anchor (or a scroll-to-text fragment) keep their restored/anchored
          position on purpose. A hash that has no element, notably AdSense's
          `#google_vignette`, is NOT a deep link: it used to skip the reset
          and leave word pages at the previous scroll offset. Anchor checks
          wait for DOMContentLoaded because this script runs before the page
          body has been parsed.

          This is a plain inline script with no `src`/`async`, so React leaves
          it where it is (it is not hoisted into <head> and cannot collide with
          the <script> tags AdSense injects there).
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
  function isAnchorHash(hash) {
    if (!hash || hash === "#" || hash === "#google_vignette") return false;
    if (hash.indexOf(":~:text=") !== -1) return true;
    var id = hash.slice(1);
    try { id = decodeURIComponent(id); } catch (error) {}
    return !!document.getElementById(id);
  }
  var navigationType = "navigate";
  try {
    navigationType = performance.getEntriesByType("navigation")[0].type;
  } catch (error) {}
  var keepPosition = navigationType === "back_forward" && !location.hash;
  var pinUntil = 0;
  var cancelled = false;
  function enableNativeRestoration() {
    if ("scrollRestoration" in history) history.scrollRestoration = "auto";
  }
  if ("scrollRestoration" in history) {
    history.scrollRestoration = keepPosition ? "auto" : "manual";
  }
  function stopPinning() {
    pinUntil = 0;
    cancelled = true;
    enableNativeRestoration();
  }
  ["pointerdown", "touchstart", "keydown", "wheel"].forEach(function (type) {
    addEventListener(type, stopPinning, { once: true, passive: true, capture: true });
  });
  addEventListener("load", function () {
    setTimeout(stopPinning, 1000);
  }, { once: true });
  function pinToTop() {
    if (cancelled || performance.now() > pinUntil) return;
    window.scrollTo(0, 0);
    requestAnimationFrame(pinToTop);
  }
  function startPinning() {
    if (cancelled || keepPosition) return;
    pinUntil = performance.now() + 2000;
    pinToTop();
  }
  function startWhenReady() {
    if (cancelled || keepPosition) return;
    if (location.hash && isAnchorHash(location.hash)) return;
    startPinning();
  }
  if (!location.hash) {
    startPinning();
  } else if (document.readyState === "loading") {
    addEventListener("DOMContentLoaded", startWhenReady, { once: true });
  } else {
    startWhenReady();
  }
})();`,
          }}
        />
        <ScrollToTop />
        {/*
          Site-wide entities: `Organization` ties the brand, logo and social
          profiles together. (`WebSite` + `SearchAction` is emitted by the
          `SchemaOrg` component on content pages.)

          JSON-LD is valid anywhere in the document, and Google parses it from
          <body> exactly the same as from <head>.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteSchema) }}
        />
        <AdSenseScript />
        <ToastProvider>
          <LanguageProvider initialLanguage={initialLang}>
            <ConsoleGreeter />
            <div>
              <Navbar />
              <main>
                <div>{children}</div>
              </main>
              <Footer />
              <GoogleAnalytics lang={initialLang} />
            </div>
          </LanguageProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
