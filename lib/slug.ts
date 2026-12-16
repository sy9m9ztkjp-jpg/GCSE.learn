/** Turn a heading into a URL-safe id. Shared by the notes loader and renderer so links always match. */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
