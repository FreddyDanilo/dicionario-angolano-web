export function getThumbnailUrl(url: string): string {
  if (!url) return url;

  if (url.startsWith("/uploads/")) {
    const parts = url.split("/");
    const filename = parts.pop();
    
    if (filename && !filename.startsWith("small.")) {
      return `/uploads/small.${filename}`;
    }
  }

  return url;
}
