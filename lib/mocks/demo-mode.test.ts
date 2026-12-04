import { resetFirebaseConfigCache } from "@/lib/firebase/config";
import { isDemoAuthEnabled, shouldUseMockStore } from "./demo-mode";

describe("demo-mode guards", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    resetFirebaseConfigCache();
    process.env = { ...originalEnv };
    delete process.env.FIREBASE_PROJECT_ID;
    delete process.env.FIREBASE_CLIENT_EMAIL;
    delete process.env.FIREBASE_PRIVATE_KEY;
    delete process.env.FIREBASE_API_KEY;
    delete process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
    delete process.env.DEMO_MODE;
    delete process.env.NEXT_PUBLIC_DEMO_MODE;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("disables demo auth when Google OAuth client ID is configured", () => {
    process.env.DEMO_MODE = "true";
    process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID = "real-client-id.apps.googleusercontent.com";
    expect(isDemoAuthEnabled()).toBe(false);
  });

  it("disables demo auth and mock store in production when Firebase is configured", () => {
    process.env.FIREBASE_PROJECT_ID = "prod-project";
    process.env.FIREBASE_CLIENT_EMAIL = "sa@prod.iam.gserviceaccount.com";
    process.env.FIREBASE_PRIVATE_KEY = "-----BEGIN PRIVATE KEY-----\nfake\n-----END PRIVATE KEY-----";
    process.env.FIREBASE_API_KEY = "fake-api-key";
    process.env.DEMO_MODE = "true";

    expect(shouldUseMockStore()).toBe(false);
    expect(isDemoAuthEnabled()).toBe(false);
  });

  it("enables demo auth when explicitly opted in and no external credentials exist", () => {
    process.env.DEMO_MODE = "true";
    expect(shouldUseMockStore()).toBe(true);
    expect(isDemoAuthEnabled()).toBe(true);
  });
});
