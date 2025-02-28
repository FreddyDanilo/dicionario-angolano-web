import "./globals.css";
import { Navbar } from "@/app/components/navbar";
import { GoogleAnalytics } from "@/app/components/google-analytics";
import { Footer } from "@/app/components/footer";
import { CookieConsent } from "@/app/components/cookie-conset";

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
      <body className="font-sans">
        <Navbar />
        {children}
        <CookieConsent />
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
