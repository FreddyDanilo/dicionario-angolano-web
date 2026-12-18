import { hasAnchorTarget } from "./scroll-anchor";

describe("hasAnchorTarget", () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="about-heading"></div>';
  });

  it("accepts a fragment that resolves to an element", () => {
    expect(hasAnchorTarget("#about-heading")).toBe(true);
  });

  it("accepts a URL-encoded id", () => {
    document.body.innerHTML = '<div id="sobre nós"></div>';

    expect(hasAnchorTarget("#sobre%20n%C3%B3s")).toBe(true);
  });

  it("rejects AdSense's #google_vignette marker", () => {
    expect(hasAnchorTarget("#google_vignette")).toBe(false);
  });

  it("rejects a fragment with no target", () => {
    expect(hasAnchorTarget("#nao-existe")).toBe(false);
  });

  it("accepts scroll-to-text fragments", () => {
    expect(hasAnchorTarget("#:~:text=significado")).toBe(true);
  });

  it("rejects empty hashes", () => {
    expect(hasAnchorTarget("")).toBe(false);
    expect(hasAnchorTarget("#")).toBe(false);
  });
});
