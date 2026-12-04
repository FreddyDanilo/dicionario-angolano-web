import { sanitizeContent } from "./sanitize-content";

describe("sanitizeContent", () => {
  it("should strip malicious script tags and inline javascript", () => {
    const dirty = `<p>Safe text</p><script>alert('xss')</script><a href="javascript:alert(1)">Click</a>`;
    const clean = sanitizeContent(dirty);

    expect(clean).not.toContain("<script>");
    expect(clean).not.toContain("alert");
    expect(clean).toContain("<p>Safe text</p>");
    expect(clean).not.toContain("javascript:");
  });

  it("should allow safe HTML formatting tags and attributes", () => {
    const dirty = `<h1>Title</h1><h2>Sub</h2><p>Hello <strong>bold</strong> and <em>italic</em></p><figure><figcaption>Caption</figcaption></figure>`;
    const clean = sanitizeContent(dirty);

    expect(clean).toContain("<h1>Title</h1>");
    expect(clean).toContain("<h2>Sub</h2>");
    expect(clean).toContain("<strong>bold</strong>");
    expect(clean).toContain("<figure><figcaption>Caption</figcaption></figure>");
  });

  it("should strip inline styles to prevent UI hijacking", () => {
    const dirty = `<p style="position:fixed;top:0;left:0;width:100%;height:100%;">Overlay</p>`;
    const clean = sanitizeContent(dirty);

    expect(clean).not.toContain("style=");
    expect(clean).toContain("<p>Overlay</p>");
  });

  it("should only allow iframes from approved hostnames", () => {
    const youtubeIframe = `<iframe src="https://www.youtube.com/embed/xyz123" width="560" height="315"></iframe>`;
    const evilIframe = `<iframe src="https://attacker.com/malware" width="560" height="315"></iframe>`;

    const cleanYoutube = sanitizeContent(youtubeIframe);
    const cleanEvil = sanitizeContent(evilIframe);

    expect(cleanYoutube).toContain("https://www.youtube.com/embed/xyz123");
    expect(cleanEvil).not.toContain("attacker.com");
    expect(cleanEvil).not.toContain("src=");
  });

  it("should stamp loading=lazy and decoding=async on images without overriding existing values", () => {
    const imgHtml = `<img src="/uploads/sample.webp" alt="Sample image" />`;
    const clean = sanitizeContent(imgHtml);

    expect(clean).toContain('loading="lazy"');
    expect(clean).toContain('decoding="async"');
    expect(clean).toContain('alt="Sample image"');
  });

  it("should respect existing width, height, and loading attributes on images", () => {
    const customImg = `<img src="/uploads/test.png" width="400" height="200" loading="eager" decoding="sync" />`;
    const clean = sanitizeContent(customImg);

    expect(clean).toContain('width="400"');
    expect(clean).toContain('height="200"');
    expect(clean).toContain('loading="eager"');
    expect(clean).toContain('decoding="sync"');
  });

  it("should strip disallowed elements such as svg and form", () => {
    const dirty = `<svg onload="alert(1)"><circle r="10"/></svg><form action="/steal"><input type="text"/></form>`;
    const clean = sanitizeContent(dirty);

    expect(clean).not.toContain("<svg");
    expect(clean).not.toContain("<form");
    expect(clean).not.toContain("<input");
  });
});
