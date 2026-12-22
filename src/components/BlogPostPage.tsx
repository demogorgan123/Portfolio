import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  estimateReadTime,
  fetchPublishedPostBySlug,
  formatPostDate,
  type PostRecord,
} from '../lib/supabase';
import { MarkdownContent } from './MarkdownContent';
import { PROFILE } from '../data/portfolioData';

interface BlogPostPageProps {
  slug: string;
  posts: PostRecord[];
  onNavigate: (path: string) => void;
}

export function BlogPostPage({ slug, posts, onNavigate }: BlogPostPageProps) {
  const cached = posts.find((p) => p.slug === slug) ?? null;
  const [post, setPost] = useState<PostRecord | null>(cached);
  const [loading, setLoading] = useState(!cached);

  useEffect(() => {
    let active = true;
    const found = posts.find((p) => p.slug === slug);
    if (found) {
      setPost(found);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchPublishedPostBySlug(slug).then((result) => {
      if (!active) return;
      setPost(result);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug, posts]);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} — ${PROFILE.name}`;
    } else if (!loading) {
      document.title = `Post not found — ${PROFILE.name}`;
    }
    return () => {
      document.title = `${PROFILE.name} — Statistics & Computing`;
    };
  }, [post, loading]);

  const currentIndex = post ? posts.findIndex((p) => p.slug === post.slug) : -1;
  const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < posts.length - 1 ? posts[currentIndex + 1] : null;

  return (
    <section className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <a
          href="/#blog"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/#blog');
          }}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#CBD5E1] transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </a>

        {loading ? (
          <div className="rich-card mt-8 rounded-2xl p-8 sm:p-10">
            <div className="relative z-10 space-y-4">
              <div className="h-4 w-40 rounded bg-[#22304A]" />
              <div className="h-9 w-3/4 rounded bg-[#22304A]" />
              <div className="h-4 w-full rounded bg-[#1D2840]" />
              <div className="h-4 w-5/6 rounded bg-[#1D2840]" />
            </div>
          </div>
        ) : !post ? (
          <div className="rich-card mt-8 rounded-2xl p-8 sm:p-12 text-center">
            <div className="relative z-10 space-y-4">
              <h1 className="font-display text-3xl font-bold text-[#F8FAFC]">
                Post not found
              </h1>
              <p className="mx-auto max-w-md text-base text-[#CBD5E1]">
                This article may have been unpublished, moved, or is currently unavailable.
              </p>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="btn-ember-gradient mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md px-5 text-sm font-semibold"
              >
                Return Home
              </a>
            </div>
          </div>
        ) : (
          <article className="rich-card mt-8 rounded-2xl p-6 sm:p-10">
            <div className="relative z-10">
              <header className="border-b border-[#2A354D] pb-6">
                <p className="flex flex-wrap items-center gap-2 text-sm text-[#CBD5E1]">
                  {post.category && (
                    <>
                      <span className="font-medium text-[#FBBF24]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span className="tabular-nums">{formatPostDate(post.created_at)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{estimateReadTime(post.content)}</span>
                </p>

                <h1 className="gradient-heading mt-3 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  {post.title}
                </h1>

                {post.summary && (
                  <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                    {post.summary}
                  </p>
                )}
              </header>

              <div className="mt-8">
                <MarkdownContent content={post.content} />
              </div>

              {(prevPost || nextPost) && (
                <nav
                  aria-label="Adjacent blog posts"
                  className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#2A354D] pt-6"
                >
                  {prevPost ? (
                    <a
                      href={`/blog/${prevPost.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${prevPost.slug}`);
                      }}
                      className="inline-flex max-w-[46%] items-center gap-2 text-left text-sm font-medium text-[#CBD5E1] transition-colors hover:text-[#FBBF24]"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" />
                      <span className="truncate">{prevPost.title}</span>
                    </a>
                  ) : (
                    <span />
                  )}

                  {nextPost && (
                    <a
                      href={`/blog/${nextPost.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${nextPost.slug}`);
                      }}
                      className="inline-flex max-w-[46%] items-center gap-2 text-right text-sm font-medium text-[#CBD5E1] transition-colors hover:text-[#FBBF24]"
                    >
                      <span className="truncate">{nextPost.title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </a>
                  )}
                </nav>
              )}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
