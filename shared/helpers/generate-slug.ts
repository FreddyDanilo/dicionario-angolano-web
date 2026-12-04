export function generateSlug(value: string) {
  const normalizedTitle = value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const slug =
    normalizedTitle
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-")
      .replace(/^-+|-+$/g, "") +
    "-" +
    new Date().getMinutes();

  return slug;
}
