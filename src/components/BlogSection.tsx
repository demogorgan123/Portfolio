import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Search,
  X,
} from 'lucide-react';
import {
  BLOG_POSTS,
  type BlogCategory,
  type BlogPost,
} from '../data/portfolioData';

const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Data Engineering',
  'Statistics',
  'Workflow',
  'Community',
];

interface BlogSectionProps {
  selectedBlogId: string | null;
  onSelectBlog: (id: string | null) => void;
  onOpenProject: (projectId: string) => void;
}

export function BlogSection({
  selectedBlogId,
  onSelectBlog,
  onOpenProject,
}: BlogSectionProps) {
  const [category, setCategory] = useState<BlogCategory>('All');
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catMatch = category === 'All' || post.category === category;
      const queryMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [category, query]);

  const activePostIndex = BLOG_POSTS.findIndex((p) => p.id === selectedBlogId);
  const activePost: BlogPost | undefined =
    activePostIndex >= 0 ? BLOG_POSTS[activePostIndex] : undefined;

  const prevPost = activePostIndex > 0 ? BLOG_POSTS[activePostIndex - 1] : null;
  const nextPost =
    activePostIndex >= 0 && activePostIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[activePostIndex + 1]
      : null;

  useEffect(() => {
    if (!activePost) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectBlog(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost, onSelectBlog]);

  const handleCopyCode = async (key: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="blog" className="border-b border-[#232730] bg-[#0B0D10] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">04. Research Notes &amp; Blog</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Writing on Data, Stats &amp; Building
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A7B4] sm:text-base">
              Short technical essays capturing practical lessons from Python data cleaning,
              survival distribution moments, reproducible notebooks, and campus leadership.
            </p>
          </div>

          <div className="relative w-full sm:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787F8E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="h-10 w-full rounded-md border border-[#232730] bg-[#101216] pl-9 pr-3 text-sm text-[#F4F4F6] placeholder:text-[#666E7F] focus:border-[#F2B705] focus:outline-none"
            />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter articles by topic"
          className="mt-8 flex flex-wrap items-center gap-1 rounded-lg border border-[#232730] bg-[#101216] p-1 w-fit max-w-full"
        >
          {BLOG_CATEGORIES.map((cat) => {
            const isActive = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                  isActive
                    ? 'bg-[#1C2029] text-[#F2B705]'
                    : 'text-[#A1A7B4] hover:text-[#F4F4F6]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filteredPosts.length === 0 ? (
          <div className="mt-10 rounded-xl border border-[#232730] bg-[#101216] p-10 text-center">
            <p className="text-sm text-[#A1A7B4]">
              No articles match &ldquo;{query}&rdquo; in {category}.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-4 inline-flex items-center rounded-md border border-[#2D3340] px-4 py-2 text-xs font-medium text-[#F4F4F6] transition-colors hover:border-[#F2B705] hover:text-[#F2B705]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => onSelectBlog(post.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectBlog(post.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Read article: ${post.title}`}
                className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#232730] bg-[#101216] p-6 transition-colors duration-150 hover:border-[#3A4150] hover:bg-[#14171D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#787F8E]">
                    <span className="text-[#F2B705]">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-[#F4F4F6] transition-colors group-hover:text-[#F2B705]">
                    {post.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A7B4]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#232730] pt-4 text-xs font-medium text-[#F4F4F6]">
                  <span className="transition-colors group-hover:text-[#F2B705]">
                    Read Note
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#787F8E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2B705]" />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/88 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => onSelectBlog(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
        >
          <article
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#2B303B] bg-[#101216] p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b border-[#232730] pb-6">
              <div>
                <p className="text-xs text-[#787F8E]">
                  <span className="text-[#F2B705]">{activePost.category}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activePost.publishedAt}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activePost.readTime}</span>
                </p>
                <h3
                  id="blog-modal-title"
                  className="mt-2 font-display text-2xl font-bold leading-tight text-[#F4F4F6] sm:text-3xl"
                >
                  {activePost.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onSelectBlog(null)}
                aria-label="Close article reader"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#232730] text-[#A1A7B4] transition-colors hover:bg-[#16191F] hover:text-[#F4F4F6] shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 space-y-8 max-w-[68ch]">
              {activePost.sections.map((section, idx) => {
                const snippetKey = `${activePost.id}-${idx}`;
                const isCopied = copiedKey === snippetKey;
                return (
                  <div key={section.heading} className="space-y-4">
                    <h4 className="font-display text-xl font-semibold text-[#F4F4F6]">
                      {section.heading}
                    </h4>

                    {section.paragraphs.map((para) => (
                      <p
                        key={para.slice(0, 24)}
                        className="text-[15px] leading-[1.75] text-[#C8CDD8]"
                      >
                        {para}
                      </p>
                    ))}

                    {section.codeSnippet && (
                      <div className="overflow-hidden rounded-lg border border-[#232730] bg-[#08090B]">
                        <div className="flex items-center justify-between gap-4 border-b border-[#232730] px-4 py-2.5">
                          <span className="text-xs text-[#787F8E]">
                            {section.codeSnippet.label}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyCode(snippetKey, section.codeSnippet!.code)
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A7B4] transition-colors hover:text-[#F2B705]"
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#F2B705]" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#E4E7EE]">
                          <code>{section.codeSnippet.code}</code>
                        </pre>
                      </div>
                    )}

                    {section.callout && (
                      <div className="rounded-lg border border-[#2D3340] bg-[#14171D] p-4 text-sm leading-relaxed text-[#D0D5DE]">
                        {section.callout}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {activePost.relatedProjectId && (
              <div className="mt-8 border-t border-[#232730] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const pid = activePost.relatedProjectId!;
                    onSelectBlog(null);
                    onOpenProject(pid);
                  }}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#F2B705] transition-colors hover:text-[#FFD042]"
                >
                  Open related project showcase
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Next / Previous Article Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#232730] pt-6">
              {prevPost ? (
                <button
                  type="button"
                  onClick={() => onSelectBlog(prevPost.id)}
                  className="inline-flex items-center gap-2 text-left text-xs font-medium text-[#A1A7B4] transition-colors hover:text-[#F4F4F6] max-w-[45%]"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span className="truncate">{prevPost.title}</span>
                </button>
              ) : (
                <span />
              )}
              {nextPost && (
                <button
                  type="button"
                  onClick={() => onSelectBlog(nextPost.id)}
                  className="inline-flex items-center gap-2 text-right text-xs font-medium text-[#A1A7B4] transition-colors hover:text-[#F4F4F6] max-w-[45%]"
                >
                  <span className="truncate">{nextPost.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              )}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
