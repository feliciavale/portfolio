/** Prefix a public/ path with the base path (needed when hosted under a sub-path, e.g. GitHub Pages). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
