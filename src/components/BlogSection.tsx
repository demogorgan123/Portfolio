import { useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import {
  estimateReadTime,
  formatPostDate,
  type PostRecord,
} from '../lib/supabase';
import { ScrollReveal, SectionHeadingRule } from './AtmosphereEffects';

interface BlogSectionProps {
  posts: PostRecord[];
  onOpenPost: (slug: string) => void;
}

export function BlogSection({ posts, onOpenPost }: BlogSectionProps) {
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(posts.map((p) => p.category.trim()).filter(Boolean))
    );
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = category === 'All' || post.category.trim() === category;
      const queryMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [posts, category, query]);

  // Hide the entire Blog section when no published posts are present.
  if (posts.length === 0) {
    return null;
  }

  const isSinglePost = filteredPosts.length === 1;
  const showSearch = posts.length > 1;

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
            {filteredPosts.map((post) => {
              const postUrl = `/blog/${post.slug}`;
              const displayDate = formatPostDate(post.created_at);
              const readTime = estimateReadTime(post.content);

              return (
                <article
                  key={post.id}
                  className={`rich-card group flex flex-col justify-between rounded-xl ${
                    isSinglePost ? 'p-8 sm:p-10' : 'p-6'
                  }`}
                >
                  <a
                    href={postUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPost(post.slug);
                    }}
                    aria-label={`Read post: ${post.title}`}
                    className="relative z-10 flex h-full flex-col justify-between rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                  >
                    <div className={isSinglePost ? 'grid gap-6 md:grid-cols-12 md:items-start' : ''}>
                      <div className={isSinglePost ? 'md:col-span-4' : ''}>
                        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#CBD5E1]">
                          {post.category && (
                            <>
                              <span className="text-[#FBBF24] font-medium">{post.category}</span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span className="tabular-nums">{displayDate}</span>
                          <span aria-hidden="true">·</span>
                          <span>{readTime}</span>
                        </div>
                      </div>

                      <div className={isSinglePost ? 'md:col-span-8' : ''}>
                        <h3
                          className={`font-display font-semibold leading-snug text-[#F8FAFC] transition-colors group-hover:text-[#FBBF24] ${
                            isSinglePost ? 'text-2xl sm:text-3xl md:mt-0' : 'mt-3 text-xl'
                          }`}
                        >
                          {post.title}
                        </h3>

                        {post.summary && (
                          <p
                            className={`mt-3 leading-relaxed text-[#CBD5E1] text-base ${
                              isSinglePost ? 'max-w-2xl' : ''
                            }`}
                          >
                            {post.summary}
                          </p>
                        )}
                      </div>
                    </div>

                    <div
                      className={`mt-6 flex items-center justify-between border-t border-[#2A354D] pt-4 text-sm font-medium text-[#F8FAFC] ${
                        isSinglePost ? 'md:pl-[calc(33.333%+0.5rem)]' : ''
                      }`}
                    >
                      <span className="transition-colors group-hover:text-[#FBBF24]">
                        Read Post
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#CBD5E1] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FBBF24]" />
                    </div>
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </ScrollReveal>
    </section>
  );
}
