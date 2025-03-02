import "./globals.css";
import { Navbar } from "@/app/components/navbar";
import { GoogleAnalytics } from "@/app/components/google-analytics";
import { Footer } from "@/app/components/footer";
import { CookieConsent } from "@/app/components/cookie-conset";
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
        <meta
          name="google-adsense-account"
          content="ca-pub-3841849696117214"
        ></meta>
        <meta
          name="facebook-domain-verification"
          content="419iyw08o9il0mqkz3wrm2wz93m6wg"
        />
      </head>
      <body className={space_grotesk.className}>
        <div>
          <Navbar />
          {children}
          <CookieConsent />
          <Footer />
          <GoogleAnalytics />
        </div>
      </body>
    </html>
  );
}
