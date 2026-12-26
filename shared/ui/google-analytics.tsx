import Script from "next/script";
import { Fragment } from "react";

export function GoogleAnalytics({ lang = "pt" }: { lang?: string }) {
  if (process.env.NODE_ENV !== "production") return null;
  const gaId = process.env.NEXT_PUBLIC_GA;
  const swgLang = lang === "en" ? "en" : "pt-BR";
  const safeLang = lang === "en" ? "en" : "pt";

  return (
    <Fragment>
      {gaId ? (
        <>
          <Script
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('set', 'user_properties', { app_language: '${safeLang}' });
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      ) : null}

      <Script
        async
        strategy="lazyOnload"
        type="application/javascript"
        src="https://news.google.com/swg/js/v1/swg-basic.js"
      />

      <Script id="swg-basic" strategy="lazyOnload">
        {`
          (self.SWG_BASIC = self.SWG_BASIC || []).push(basicSubscriptions => {
            basicSubscriptions.init({
              type: "NewsArticle",
              isPartOfType: ["Product"],
              isPartOfProductId: "CAowqJu7DA:openaccess",
              clientOptions: { theme: "light", lang: "${swgLang}" },
            });
          });
        `}
      </Script>
    </Fragment>
  );
}
