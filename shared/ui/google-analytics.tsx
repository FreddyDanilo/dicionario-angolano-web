import Script from "next/script";
import { Fragment } from "react";

export function GoogleAnalytics() {
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <Fragment>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA}`}
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${process.env.NEXT_PUBLIC_GA}');
        `}
      </Script>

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
              clientOptions: { theme: "light", lang: "pt-BR" },
            });
          });
        `}
      </Script>
    </Fragment>
  );
}
