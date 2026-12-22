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
import { BLOG_POSTS, type BlogPost } from '../data/blogPosts';
import { ScrollReveal, SectionHeadingRule } from './AtmosphereEffects';

export function BlogSection() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(BLOG_POSTS.map((p) => p.category).filter((c): c is string => Boolean(c)))
    );
    return unique.length > 1 ? ['All', ...unique] : [];
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const catMatch = category === 'All' || post.category === category;
      const queryMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        (post.category ?? '').toLowerCase().includes(q);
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
      if (e.key === 'Escape') setSelectedBlogId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePost]);

  // Hide the entire Blog section when no real posts are present.
  if (BLOG_POSTS.length === 0) {
    return null;
  }

  const isSinglePost = filteredPosts.length === 1;
  const showSearch = BLOG_POSTS.length > 1;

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
    <section id="blog" className="relative border-b border-[#2A354D] bg-[#121826]/92 py-20 lg:py-24">
      <ScrollReveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="heading-ambient-glow">
            <p className="relative z-10 text-sm font-semibold text-[#FBBF24]">05. Blog</p>
            <h2 className="gradient-heading relative z-10 mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Notes &amp; Writing
            </h2>
            <div className="relative z-10">
              <SectionHeadingRule />
            </div>
          </div>

          {showSearch && (
            <div className="relative w-full sm:w-72 shrink-0">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#CBD5E1]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search posts..."
                aria-label="Search blog posts"
                className="h-10 w-full rounded-md border border-[#2A354D] bg-[#0F1624] pl-9 pr-3 text-sm text-[#F8FAFC] placeholder:text-[#94A3B8] focus:border-[#FBBF24] focus:outline-none"
              />
            </div>
          )}
        </div>

        {categories.length > 0 && (
          <div
            role="tablist"
            aria-label="Filter posts by category"
            className="mt-8 flex flex-wrap items-center gap-1 rounded-lg border border-[#2A354D] bg-[#0F1624] p-1 w-fit max-w-full"
          >
            {categories.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                    isActive
                      ? 'bg-[#22304A] text-[#FBBF24]'
                      : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {filteredPosts.length === 0 ? (
          <div className="rich-card mt-10 rounded-xl p-10 text-center">
            <p className="relative z-10 text-base text-[#CBD5E1]">
              No posts match your current search or filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="relative z-10 mt-4 inline-flex min-h-[40px] items-center rounded-md border border-[#334361] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className={`mt-10 grid gap-6 ${isSinglePost ? 'grid-cols-1' : 'md:grid-cols-2'}`}>
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedBlogId(post.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedBlogId(post.id);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Read post: ${post.title}`}
                className={`rich-card group flex cursor-pointer flex-col justify-between rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                  isSinglePost ? 'p-8 sm:p-10' : 'p-6'
                }`}
              >
                <div className={`relative z-10 ${isSinglePost ? 'grid gap-6 md:grid-cols-12 md:items-start' : ''}`}>
                  <div className={isSinglePost ? 'md:col-span-4' : ''}>
                    <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#CBD5E1]">
                      {post.category && <span className="text-[#F2B705]">{post.category}</span>}
                      {post.category && <span aria-hidden="true">·</span>}
                      <span className="tabular-nums">{post.date}</span>
                      {post.readTime && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className={isSinglePost ? 'md:col-span-8' : ''}>
                    <h3
                      className={`font-display font-semibold leading-snug text-[#F4F4F6] transition-colors group-hover:text-[#F2B705] ${
                        isSinglePost ? 'text-2xl sm:text-3xl md:mt-0' : 'mt-3 text-xl'
                      }`}
                    >
                      {post.title}
                    </h3>

                    <p
                      className={`mt-3 leading-relaxed text-[#CBD5E1] text-base ${
                        isSinglePost ? 'max-w-2xl' : ''
                      }`}
                    >
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div
                  className={`relative z-10 mt-6 flex items-center justify-between border-t border-[#2A354D] pt-4 text-sm font-medium text-[#F8FAFC] ${
                    isSinglePost ? 'md:pl-[calc(33.333%+0.5rem)]' : ''
                  }`}
                >
                  <span className="transition-colors group-hover:text-[#FBBF24]">Read Post</span>
                  <ArrowUpRight className="h-4 w-4 text-[#CBD5E1] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FBBF24]" />
                </div>
              </article>
            ))}
          </div>
        )}
      </ScrollReveal>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050608]/88 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedBlogId(null)}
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
                <p className="text-xs text-[#949BA9]">
                  {activePost.category && (
                    <>
                      <span className="text-[#F2B705]">{activePost.category}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                    </>
                  )}
                  <span className="tabular-nums">{activePost.date}</span>
                  {activePost.readTime && (
                    <>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{activePost.readTime}</span>
                    </>
                  )}
                </p>
                <h3
                  id="blog-modal-title"
                  className="mt-2 font-display text-2xl font-bold leading-tight text-[#F4F4F6] sm:text-3xl"
                >
                  {activePost.title}
                </h3>
                <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#A1A7B4]">
                  {activePost.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBlogId(null)}
                aria-label="Close post reader"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#232730] text-[#A1A7B4] transition-colors hover:bg-[#16191F] hover:text-[#F4F4F6] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8 max-w-[68ch] space-y-5">
              {activePost.content.map((para, idx) => (
                <p
                  key={`${activePost.id}-p-${idx}`}
                  className="text-[15px] leading-[1.75] text-[#D0D5DE]"
                >
                  {para}
                </p>
              ))}

              {activePost.codeSnippet && (
                <div className="overflow-hidden rounded-lg border border-[#232730] bg-[#08090B]">
                  <div className="flex items-center justify-between gap-4 border-b border-[#232730] px-4 py-2.5">
                    <span className="text-xs text-[#949BA9]">{activePost.codeSnippet.label}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(activePost.id, activePost.codeSnippet!.code)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A7B4] transition-colors hover:text-[#F2B705]"
                    >
                      {copiedKey === activePost.id ? (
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
                    <code>{activePost.codeSnippet.code}</code>
                  </pre>
                </div>
              )}
            </div>

            {(prevPost || nextPost) && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#232730] pt-6">
                {prevPost ? (
                  <button
                    type="button"
                    onClick={() => setSelectedBlogId(prevPost.id)}
                    className="inline-flex max-w-[45%] items-center gap-2 text-left text-xs font-medium text-[#A1A7B4] transition-colors hover:text-[#F4F4F6]"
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
                    onClick={() => setSelectedBlogId(nextPost.id)}
                    className="inline-flex max-w-[45%] items-center gap-2 text-right text-xs font-medium text-[#A1A7B4] transition-colors hover:text-[#F4F4F6]"
                  >
                    <span className="truncate">{nextPost.title}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                )}
              </div>
            )}
          </article>
        </div>
      )}
    </section>
  );
}
