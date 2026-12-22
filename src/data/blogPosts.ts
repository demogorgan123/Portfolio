export interface BlogPost {
  id: string;
  title: string;
  date: string;
  summary: string;
  /** Full article content split into paragraphs. */
  content: string[];
  category?: string;
  readTime?: string;
  codeSnippet?: {
    label: string;
    code: string;
  };
}

/**
 * Add only real published posts here.
 * When this array is empty, the Blog section and its navigation link are hidden automatically.
 */
export const BLOG_POSTS: BlogPost[] = [];
