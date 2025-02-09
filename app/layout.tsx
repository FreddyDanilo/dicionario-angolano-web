import "./globals.css";
import { Navbar } from "@/components/navbar";
import { GoogleAnalytics } from "@/components/google-analytics";
import { Footer } from "@/components/footer";
import { CookieConsent } from "@/components/cookie-conset";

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
      </head>
      <body>
        <Navbar />
        {children}
        <CookieConsent />
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
