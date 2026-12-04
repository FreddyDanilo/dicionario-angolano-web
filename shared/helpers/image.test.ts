import { getThumbnailUrl } from "./image";

describe("getThumbnailUrl", () => {
  it("should convert an upload image URL to a small thumbnail URL", () => {
    expect(getThumbnailUrl("/uploads/banner.webp")).toBe(
      "/uploads/small.banner.webp",
    );
  });

  it("should not double-prefix if already small", () => {
    expect(getThumbnailUrl("/uploads/small.banner.webp")).toBe(
      "/uploads/small.banner.webp",
    );
  });

  it("should return unchanged for external or non-upload URLs", () => {
    expect(getThumbnailUrl("https://example.com/image.jpg")).toBe(
      "https://example.com/image.jpg",
    );
    expect(getThumbnailUrl("/assets/logo.png")).toBe("/assets/logo.png");
  });

  it("should handle empty strings or falsy values", () => {
    expect(getThumbnailUrl("")).toBe("");
  });
});
