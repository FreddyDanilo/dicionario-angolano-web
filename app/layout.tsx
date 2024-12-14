import { Navbar } from "@/components/navbar";
import "./globals.css";
import { GoogleAnalitics } from "@/components/google-analitics";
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
        <GoogleAnalitics />
      </body>
    </html>
  );
}
