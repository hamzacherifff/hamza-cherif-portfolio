import type { L } from "@/i18n/config";

/**
 * Notes and articles. Empty on purpose: the /writing routes, nav entry and sitemap entries only
 * exist once at least one post is published (no empty pages). See docs/ADDING_PROJECTS.md.
 */
export type Block = { type: "p"; text: L } | { type: "h2"; text: L } | { type: "code"; code: string; lang?: string } | { type: "quote"; text: L; source?: string };

export type Post = {
  slug: string;
  title: L;
  summary: L;
  published: string; // YYYY-MM-DD
  tags: string[];
  /** true when AI tools helped draft the text; shown on the post. */
  aiAssisted?: boolean;
  body: Block[];
};

export const posts: Post[] = [];

export const hasWriting = posts.length > 0;

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
