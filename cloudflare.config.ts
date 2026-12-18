import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersCacheConfig();

export default defineConfig({
  accountId: "ddc04c7ae428e7079cbc22bbdb1fd116",
  worker: defineWorker({
    ...cache,
    name: "dicionario-angolano-web",
    workersDev: false,
    previewUrls: false,
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-16",
    domains: ["dicionarioangolano.com", "www.dicionarioangolano.com"],
    observability: { enabled: false },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      JWT_SECRET: bindings.secret(),
      NEXT_PUBLIC_GA: bindings.secret(),
      NEXT_GA_PROPERTY_ID: bindings.secret(),
      GA_PROPERTY_ID: bindings.secret(),
      NEXT_PUBLIC_URL: bindings.secret(),
      NEXT_PUBLIC_URL_NAKED: bindings.secret(),
      GA_CLIENT_EMAIL: bindings.secret(),
      GA_PRIVATE_KEY: bindings.secret(),
      REWARD_BRIDGE_SECRET: bindings.secret(),
      DUDOPOST_APP_URL: bindings.secret(),
      DUDOPOST_BRIDGE_URL: bindings.secret(),
      NEXT_PUBLIC_DUDOPOST_APP_URL: bindings.secret(),
      FIREBASE_PROJECT_ID: bindings.secret(),
      FIREBASE_API_KEY: bindings.secret(),
      FIREBASE_CLIENT_EMAIL: bindings.secret(),
      FIREBASE_PRIVATE_KEY: bindings.secret(),
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: bindings.secret(),
      NEXT_PUBLIC_FIREBASE_API_KEY: bindings.secret(),
      NEXT_PUBLIC_GOOGLE_CLIENT_ID: bindings.secret(),
      SUPER_ADMIN_EMAIL: bindings.secret(),
      DEMO_MODE: bindings.secret(),
      NEXT_PUBLIC_DEMO_MODE: bindings.secret(),
    },
    exports: { ...cache.exports },
  }),
});
