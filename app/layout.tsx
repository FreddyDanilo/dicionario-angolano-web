import "./globals.css";
import { Navbar } from "@/app/components/navbar";
import { GoogleAnalytics } from "@/app/components/google-analytics";
import { Footer } from "@/app/components/footer";
import { CookieConsent } from "@/app/components/cookie-conset";
import { SchemaOrg } from "@/app/components/schema-org";
import { Space_Grotesk } from "next/font/google";

const space_grotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  preload: true,
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO">
      <head>
        <meta
          name="google-site-verification"
          content="n4QHlQDTt-rq85WoVIZ2pz2zW1PSHnbAHirCK_qJBss"
        />
        <meta name="google-adsense-account" content="ca-pub-3841849696117214" />
        <meta
          name="facebook-domain-verification"
          content="419iyw08o9il0mqkz3wrm2wz93m6wg"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="robots" content="index, follow" />
        <meta
          name="googlebot"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <meta
          name="bingbot"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />
        <link rel="canonical" href="https://dicionarioangolano.com" />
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
        <div>
          <Navbar />
          {children}
          <CookieConsent />
          <Footer />
          <GoogleAnalytics />
          <SchemaOrg
            type="website"
            title="Dicionário de Português de Angola"
            description="Dicionário exclusivo do português angolano com palavras, significados e expressões culturais de Angola"
            url="https://dicionarioangolano.com"
            image="https://dicionarioangolano.com/banner.png"
          />
        </div>
      </body>
    </html>
  );
}
