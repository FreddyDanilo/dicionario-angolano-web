import sanitizeHtml from "sanitize-html";
import imageDimensions from "@/assets/image-dimensions.json";

/**
 * Single source of truth for sanitizing CMS-authored HTML before it is
 * injected with `dangerouslySetInnerHTML`.
 *
 * SECURITY
 * --------
 *  - `iframe` is allowed, but only from a short hostname allow-list, so an
 *    article cannot embed an arbitrary third-party frame.
 *  - Scheme allow-list drops `javascript:`, `vbscript:` and `data:` URLs.
 *  - SVG-related tags are intentionally NOT allowed: SVG can carry script and
 *    SMIL animation that bypasses URL scheme checks.
 *  - `style` is stripped, so content cannot overlay or hide page elements.
 *
 * PERFORMANCE (why the `img` transform exists)
 * --------------------------------------------
 * Article bodies contain ~60 `<img>` tags written by the editor with no
 * width/height, and the stripped `style` attribute used to carry the sizing.
 * The browser therefore could not reserve space and every article image caused
 * a layout shift (CLS is a ranking signal and a Core Web Vital).
 *
 * Rather than trusting the editor, the real pixel dimensions are measured at
 * build time (`assets/image-dimensions.json`) and stamped onto every `<img>`
 * as it is sanitized - so existing content is fixed without editing the
 * database, and `loading`/`decoding` are set correctly too.
 */

const ALLOWED_IFRAME_HOSTNAMES = [
  "www.youtube.com",
  "youtube.com",
  "youtu.be",
  "www.youtube-nocookie.com",
  "player.vimeo.com",
  "www.google.com",
  "maps.google.com",
];

const ALLOWED_TAGS = sanitizeHtml.defaults.allowedTags.concat([
  "img",
  "iframe",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "span",
  "figure",
  "figcaption",
  "br",
]);

const ALLOWED_ATTRIBUTES: sanitizeHtml.IOptions["allowedAttributes"] = {
  ...sanitizeHtml.defaults.allowedAttributes,
  img: [
    "src",
    "srcset",
    "alt",
    "title",
    "width",
    "height",
    "loading",
    "decoding",
  ],
  iframe: [
    "src",
    "width",
    "height",
    "title",
    "allow",
    "allowfullscreen",
    "loading",
    "frameborder",
    "referrerpolicy",
  ],
  a: ["href", "name", "target", "rel"],
};

type Dimensions = Record<string, { width: number; height: number }>;
const DIMENSIONS = imageDimensions as Dimensions;

/** Normalizes an image URL to the manifest key (`/uploads/foo.webp`). */
function toPublicPath(src: string | undefined): string | null {
  if (!src) return null;
  const withoutOrigin = src.replace(/^https?:\/\/[^/]+/, "");
  const withoutQuery = withoutOrigin.split("?")[0].split("#")[0];
  return withoutQuery.startsWith("/") ? withoutQuery : `/${withoutQuery}`;
}

/**
 * Stamps intrinsic dimensions and correct loading hints onto every content
 * image. Existing attributes always win, so a future editor fix is respected.
 */
function transformImage(
  tagName: string,
  attribs: Record<string, string>,
): { tagName: string; attribs: Record<string, string> } {
  const next: Record<string, string> = { ...attribs };

  const key = toPublicPath(attribs.src);
  const measured = key ? DIMENSIONS[key] : undefined;

  if (measured) {
    if (!next.width) next.width = String(measured.width);
    if (!next.height) next.height = String(measured.height);
  }

  if (!next.loading) next.loading = "lazy";
  if (!next.decoding) next.decoding = "async";

  return { tagName, attribs: next };
}

export const CONTENT_SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ALLOWED_TAGS,
  allowedAttributes: ALLOWED_ATTRIBUTES,
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesAppliedToAttributes: ["href", "src", "cite"],
  allowedIframeHostnames: ALLOWED_IFRAME_HOSTNAMES,
  allowIframeRelativeUrls: false,
  allowProtocolRelative: false,
  disallowedTagsMode: "discard",
  // Never trust inline styles from content.
  allowedStyles: {},
  parser: {
    lowerCaseTags: true,
  },
  transformTags: {
    img: transformImage,
  },
};

/** Sanitizes CMS HTML for safe rendering. */
export function sanitizeContent(html: string): string {
  return sanitizeHtml(html, CONTENT_SANITIZE_OPTIONS);
}
