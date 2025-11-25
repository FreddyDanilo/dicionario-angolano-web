import { CookieConsent } from "@/app/components/cookie-conset";
import { Footer } from "@/app/components/footer";
import { GoogleAnalytics } from "@/app/components/google-analytics";
import { Navbar } from "@/app/components/navbar";
import { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const space_grotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL!),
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
  other: {
    "google-adsense-account": "ca-pub-2085200373687174",
    "facebook-domain-verification": "419iyw08o9il0mqkz3wrm2wz93m6wg",
    "theme-color": "#ffffff",
    "msapplication-TileColor": "#ffffff",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO">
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
      </head>
      <body className={space_grotesk.className}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:bg-orange-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-xl"
        >
          Pular para o conteúdo principal
        </a>
        <div>
          <Navbar />
          <main id="main-content">{children}</main>
          <CookieConsent />
          <Footer />
          <GoogleAnalytics />
          <Script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2085200373687174"
            crossOrigin="anonymous"
            strategy="lazyOnload"
          />
        </div>
      </body>
    </html>
  );
}
