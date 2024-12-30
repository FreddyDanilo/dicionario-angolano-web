import "./globals.css";
import { Navbar } from "@/components/navbar";
import { GoogleAnalytics } from "@/components/google-analytics";
import { Footer } from "@/components/footer";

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
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
