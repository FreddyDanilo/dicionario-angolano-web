/**
 * Security headers.
 *
 * Applied at the Vercel CDN layer (not inside a serverless function), so they
 * add zero function invocations and zero cost.
 *
 * CSP notes:
 *  - AdSense + GA4 require a fairly wide `script-src`. A nonce-based CSP would
 *    force every page to render dynamically, which would destroy the
 *    static/ISR strategy this site depends on to stay inside the free tier.
 *    We therefore allow `'unsafe-inline'` scripts but keep `'unsafe-eval'`
 *    development-only and lock down every other directive
 *    (object-src, base-uri, frame-ancestors, form-action).
 *  - `img-src ... https:` is required because ad creatives are served from
 *    arbitrary advertiser CDNs.
 */

const GA_DOMAINS = [
  "https://www.google-analytics.com",
  "https://region1.google-analytics.com",
  "https://analytics.google.com",
  "https://www.googletagmanager.com",
];

const ADSENSE_SCRIPT_DOMAINS = [
  "https://pagead2.googlesyndication.com",
  "https://partner.googleadservices.com",
  "https://tpc.googlesyndication.com",
  "https://securepubads.g.doubleclick.net",
  "https://www.googletagservices.com",
  "https://adservice.google.com",
  "https://fundingchoicesmessages.google.com",
  "https://*.googlesyndication.com",
  "https://*.doubleclick.net",
];

const ADSENSE_FRAME_DOMAINS = [
  "https://googleads.g.doubleclick.net",
  "https://tpc.googlesyndication.com",
  "https://www.google.com",
  "https://*.googlesyndication.com",
  "https://*.doubleclick.net",
  "https://www.youtube.com",
  "https://youtube.com",
  "https://fundingchoicesmessages.google.com",
];

/**
 * "Subscribe with Google" (swg-basic.js) is loaded from news.google.com by
 * shared/ui/google-analytics.tsx. It is a revenue feature for news publishers,
 * so it must be explicitly allowed or the CSP silently disables it.
 */
const SWG_DOMAINS = [
  "https://news.google.com",
  "https://*.google.com",
];

export function buildSecurityHeaders({ isDev = false } = {}) {
  const scriptSrc = [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    ...GA_DOMAINS,
    ...ADSENSE_SCRIPT_DOMAINS,
    ...SWG_DOMAINS,
  ];

  const connectSrc = [
    "'self'",
    ...GA_DOMAINS,
    "https://pagead2.googlesyndication.com",
    "https://*.googlesyndication.com",
    "https://*.doubleclick.net",
    "https://api.dicebear.com",
    "https://fundingchoicesmessages.google.com",
    ...SWG_DOMAINS,
    ...(isDev ? ["ws:", "http://localhost:*"] : []),
  ];

  const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    `script-src ${scriptSrc.join(" ")}`,
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src ${connectSrc.join(" ")}`,
    `frame-src ${[...ADSENSE_FRAME_DOMAINS, ...SWG_DOMAINS].join(" ")}`,
    "media-src 'self' https://dicionarioangolano.com",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "upgrade-insecure-requests",
  ].join("; ");

  return [
    { key: "Content-Security-Policy", value: csp },
    {
      key: "Strict-Transport-Security",
      value: "max-age=63072000; includeSubDomains; preload",
    },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: [
        "camera=()",
        "microphone=()",
        "geolocation=()",
        "payment=()",
        "usb=()",
        "magnetometer=()",
        "gyroscope=()",
        "accelerometer=()",
        "interest-cohort=()",
      ].join(", "),
    },
    // `same-origin` would sever window.opener and break the "Subscribe with
    // Google" / Google Sign-In popup flow. `same-origin-allow-popups` keeps the
    // isolation while letting those popups work.
    { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
    { key: "Cross-Origin-Resource-Policy", value: "same-site" },
    { key: "X-DNS-Prefetch-Control", value: "on" },
  ];
}
