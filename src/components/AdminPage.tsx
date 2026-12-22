import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  FilePenLine,
  LogOut,
  Plus,
  Save,
  Send,
  Trash2,
} from 'lucide-react';
import {
  ADMIN_EMAIL,
  formatPostDate,
  isAdminEmail,
  isSupabaseConfigured,
  isValidSlug,
  slugify,
  supabase,
  type PostRecord,
} from '../lib/supabase';
import { MarkdownContent } from './MarkdownContent';
import { PROFILE } from '../data/portfolioData';

interface AdminPageProps {
  onNavigate: (path: string) => void;
  onPostsChanged: () => void;
}

interface EditorState {
  id: string | null;
  title: string;
  slug: string;
  slugTouched: boolean;
  summary: string;
  category: string;
  content: string;
  published: boolean;
}

interface SavedDraftPayload extends EditorState {
  savedAt: string;
}

const ADMIN_DRAFT_STORAGE_KEY = 'sk_admin_unsent_draft_v1';

const EMPTY_EDITOR: EditorState = {
  id: null,
  title: '',
  slug: '',
  slugTouched: false,
  summary: '',
  category: '',
  content: '',
  published: false,
};

function hasDraftContent(state: EditorState): boolean {
  return Boolean(
    state.title.trim() ||
      state.slug.trim() ||
      state.summary.trim() ||
      state.category.trim() ||
      state.content.trim()
  );
}

function readLocalDraft(): SavedDraftPayload | null {
  try {
    const raw = window.localStorage.getItem(ADMIN_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SavedDraftPayload>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      id: typeof parsed.id === 'string' ? parsed.id : null,
      title: typeof parsed.title === 'string' ? parsed.title : '',
      slug: typeof parsed.slug === 'string' ? parsed.slug : '',
      slugTouched: Boolean(parsed.slugTouched),
      summary: typeof parsed.summary === 'string' ? parsed.summary : '',
      category: typeof parsed.category === 'string' ? parsed.category : '',
      content: typeof parsed.content === 'string' ? parsed.content : '',
      published: Boolean(parsed.published),
      savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function clearLocalDraft(): void {
  try {
    window.localStorage.removeItem(ADMIN_DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function formatSavedTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function AdminPage({ onNavigate, onPostsChanged }: AdminPageProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(!isSupabaseConfigured);

  // Login form state (no sign-up form)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Posts & editor state
  const [posts, setPosts] = useState<PostRecord[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [editor, setEditor] = useState<EditorState>(EMPTY_EDITOR);
  const [mode, setMode] = useState<'write' | 'preview'>('write');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [localSavedAt, setLocalSavedAt] = useState<string | null>(null);
  const [restoredDraft, setRestoredDraft] = useState(false);
  const hasRestoredRef = useRef(false);
  const suppressNextAutosaveRef = useRef(false);

  useEffect(() => {
    document.title = `Admin — ${PROFILE.name}`;
    return () => {
      document.title = `${PROFILE.name} — Statistics & Computing`;
    };
  }, []);

  useEffect(() => {
    if (!supabase) return;

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session ?? null);
      setAuthReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      setAuthReady(true);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const isAuthorizedAdmin = Boolean(session && isAdminEmail(session.user.email));

  const loadAllPosts = useCallback(async () => {
    if (!supabase || !isAuthorizedAdmin) return;
    setLoadingPosts(true);
    const { data, error } = await supabase
      .from('posts')
      .select('id, title, slug, summary, category, content, published, created_at, updated_at')
      .order('updated_at', { ascending: false });

    if (error) {
      setFeedback({ type: 'error', text: error.message });
    } else if (Array.isArray(data)) {
      setPosts(data as PostRecord[]);
    }
    setLoadingPosts(false);
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (isAuthorizedAdmin) {
      loadAllPosts();
      if (!hasRestoredRef.current) {
        hasRestoredRef.current = true;
        const saved = readLocalDraft();
        if (saved && hasDraftContent(saved)) {
          suppressNextAutosaveRef.current = true;
          setEditor({
            id: saved.id,
            title: saved.title,
            slug: saved.slug,
            slugTouched: saved.slugTouched,
            summary: saved.summary,
            category: saved.category,
            content: saved.content,
            published: saved.published,
          });
          setLocalSavedAt(saved.savedAt);
          setRestoredDraft(true);
        }
      }
    } else {
      setPosts([]);
      hasRestoredRef.current = false;
      suppressNextAutosaveRef.current = false;
    }
  }, [isAuthorizedAdmin, loadAllPosts]);

  // Debounced local autosave of unsent drafts for authorized admin sessions
  useEffect(() => {
    if (!isAuthorizedAdmin) return;
    if (suppressNextAutosaveRef.current) {
      suppressNextAutosaveRef.current = false;
      return;
    }
    if (!hasDraftContent(editor)) {
      return;
    }

    const timer = window.setTimeout(() => {
      const savedAt = new Date().toISOString();
      const payload: SavedDraftPayload = { ...editor, savedAt };
      try {
        window.localStorage.setItem(ADMIN_DRAFT_STORAGE_KEY, JSON.stringify(payload));
        setLocalSavedAt(savedAt);
      } catch {
        // Ignore storage quota errors
      }
    }, 400);

    return () => window.clearTimeout(timer);
  }, [editor, isAuthorizedAdmin]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError(null);
    setAuthLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) {
        setAuthError(error.message);
      } else {
        setPassword('');
      }
    } catch {
      setAuthError('Unable to reach authentication service. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const resetLocalDraftState = () => {
    clearLocalDraft();
    setLocalSavedAt(null);
    setRestoredDraft(false);
    suppressNextAutosaveRef.current = true;
  };

  const handleSignOut = async () => {
    resetLocalDraftState();
    if (!supabase) return;
    await supabase.auth.signOut();
    setEditor(EMPTY_EDITOR);
    setFeedback(null);
    setConfirmDeleteId(null);
  };

  const discardLocalDraft = () => {
    resetLocalDraftState();
    setEditor(EMPTY_EDITOR);
    setMode('write');
    setFeedback({ type: 'success', text: 'Local draft discarded.' });
  };

  const startNewPost = () => {
    resetLocalDraftState();
    setEditor(EMPTY_EDITOR);
    setMode('write');
    setFeedback(null);
    setConfirmDeleteId(null);
  };

  const editPost = (post: PostRecord) => {
    resetLocalDraftState();
    setEditor({
      id: post.id,
      title: post.title,
      slug: post.slug,
      slugTouched: true,
      summary: post.summary,
      category: post.category,
      content: post.content,
      published: post.published,
    });
    setMode('write');
    setFeedback(null);
    setConfirmDeleteId(null);
  };

  const handleTitleChange = (value: string) => {
    setEditor((prev) => ({
      ...prev,
      title: value,
      slug: prev.slugTouched ? prev.slug : slugify(value),
    }));
  };

  const savePost = async (targetPublished: boolean) => {
    if (!supabase || !isAuthorizedAdmin) return;
    setFeedback(null);

    const cleanTitle = editor.title.trim();
    const cleanSlug = slugify(editor.slug || cleanTitle);
    const cleanSummary = editor.summary.trim();
    const cleanCategory = editor.category.trim();

    if (!cleanTitle) {
      setFeedback({ type: 'error', text: 'Please enter a title.' });
      return;
    }
    if (!cleanSlug || !isValidSlug(cleanSlug)) {
      setFeedback({
        type: 'error',
        text: 'Slug must use lowercase letters, numbers, and hyphens only.',
      });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: cleanTitle,
        slug: cleanSlug,
        summary: cleanSummary,
        category: cleanCategory,
        content: editor.content,
        published: targetPublished,
      };

      if (editor.id) {
        const { data, error } = await supabase
          .from('posts')
          .update(payload)
          .eq('id', editor.id)
          .select('id, title, slug, summary, category, content, published, created_at, updated_at')
          .single();

        if (error) {
          if (error.code === '23505') {
            setFeedback({ type: 'error', text: 'A post with that slug already exists.' });
          } else {
            setFeedback({ type: 'error', text: error.message });
          }
          return;
        }
        const saved = data as PostRecord;
        setEditor({
          id: saved.id,
          title: saved.title,
          slug: saved.slug,
          slugTouched: true,
          summary: saved.summary,
          category: saved.category,
          content: saved.content,
          published: saved.published,
        });
      } else {
        const { data, error } = await supabase
          .from('posts')
          .insert(payload)
          .select('id, title, slug, summary, category, content, published, created_at, updated_at')
          .single();

        if (error) {
          if (error.code === '23505') {
            setFeedback({ type: 'error', text: 'A post with that slug already exists.' });
          } else {
            setFeedback({ type: 'error', text: error.message });
          }
          return;
        }
        const saved = data as PostRecord;
        setEditor({
          id: saved.id,
          title: saved.title,
          slug: saved.slug,
          slugTouched: true,
          summary: saved.summary,
          category: saved.category,
          content: saved.content,
          published: saved.published,
        });
      }

      resetLocalDraftState();
      setFeedback({
        type: 'success',
        text: targetPublished ? 'Post published.' : 'Draft saved.',
      });
      await loadAllPosts();
      onPostsChanged();
    } catch {
      setFeedback({ type: 'error', text: 'Network error while saving post.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!supabase || !isAuthorizedAdmin) return;
    setFeedback(null);
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    setConfirmDeleteId(null);
    if (editor.id === id) {
      resetLocalDraftState();
      setEditor(EMPTY_EDITOR);
    }
    setFeedback({ type: 'success', text: 'Post deleted.' });
    await loadAllPosts();
    onPostsChanged();
  };

  return (
    <div className="min-h-screen bg-[#0D111A] text-[#F1F5F9] safe-top safe-bottom safe-x">
      <div className="mx-auto max-w-6xl px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A354D] pb-5 sm:gap-4 sm:pb-6">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm text-[#CBD5E1] transition-colors hover:text-[#FBBF24]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to portfolio
            </a>
            <h1 className="gradient-heading mt-1 font-display text-2xl font-bold tracking-tight sm:mt-2 sm:text-3xl">
              Blog Admin
            </h1>
          </div>

          {session && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#334361] bg-[#182032] px-4 text-sm font-medium text-[#E2E8F0] transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24]"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          )}
        </div>

        {!isSupabaseConfigured ? (
          <div className="rich-card mx-auto mt-12 max-w-xl rounded-2xl p-8">
            <div className="relative z-10 space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                Supabase not configured
              </h2>
              <p className="text-base leading-relaxed text-[#CBD5E1]">
                Set <code className="font-mono text-[#FDE68A]">VITE_SUPABASE_URL</code> and{' '}
                <code className="font-mono text-[#FDE68A]">VITE_SUPABASE_ANON_KEY</code> in your
                environment variables to enable blog sign-in and post management.
              </p>
            </div>
          </div>
        ) : !authReady ? (
          <p className="mt-12 text-center text-base text-[#CBD5E1]">Checking session…</p>
        ) : !session ? (
          <div className="rich-card mx-auto mt-12 max-w-md rounded-2xl p-7 sm:p-8">
            <form onSubmit={handleLogin} className="relative z-10 space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">Sign In</h2>
                <p className="mt-1 text-sm text-[#CBD5E1]">
                  Administrator access only.
                </p>
              </div>

              {authError && (
                <p
                  role="alert"
                  className="rounded-md border border-red-500/40 bg-red-950/50 px-3.5 py-2.5 text-sm text-red-200"
                >
                  {authError}
                </p>
              )}

              <div>
                <label htmlFor="admin-email" className="block text-sm font-medium text-[#E2E8F0]">
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-md border border-[#334361] bg-[#0F1624] px-3.5 text-base text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#FBBF24] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-sm font-medium text-[#E2E8F0]">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-md border border-[#334361] bg-[#0F1624] px-3.5 text-base text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#FBBF24] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="btn-ember-gradient inline-flex min-h-[48px] w-full items-center justify-center rounded-md text-base font-semibold disabled:opacity-60"
              >
                {authLoading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="rich-card mx-auto mt-12 max-w-md rounded-2xl p-8 text-center">
            <div className="relative z-10 space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                Access denied
              </h2>
              <p className="text-base text-[#CBD5E1]">
                This account is not authorized to manage posts. Sign in with{' '}
                <span className="font-mono text-sm text-[#FDE68A]">{ADMIN_EMAIL}</span>.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12">
            {/* Sidebar: Post List (placed below editor on mobile so writing comes first) */}
            <aside className="order-2 lg:order-1 lg:col-span-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Posts ({posts.length})
                </h2>
                <button
                  type="button"
                  onClick={startNewPost}
                  className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-md border border-[#334361] bg-[#182032] px-4 text-sm font-medium text-[#FBBF24] transition-colors hover:border-[#FBBF24]"
                >
                  <Plus className="h-4 w-4" />
                  New
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {loadingPosts ? (
                  <p className="text-sm text-[#CBD5E1]">Loading posts…</p>
                ) : posts.length === 0 ? (
                  <div className="rich-card rounded-xl p-5 text-sm text-[#CBD5E1]">
                    <p className="relative z-10">No posts yet. Write your first draft.</p>
                  </div>
                ) : (
                  posts.map((post) => {
                    const isSelected = editor.id === post.id;
                    return (
                      <div
                        key={post.id}
                        className={`rounded-xl border p-4 transition-colors ${
                          isSelected
                            ? 'border-[#FBBF24] bg-[#1A2438]'
                            : 'border-[#2A354D] bg-[#121826] hover:border-[#3B4B6B]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => editPost(post)}
                            className="min-w-0 flex-1 text-left focus-visible:outline-none"
                          >
                            <span
                              className={`inline-block rounded px-2 py-0.5 font-mono text-[11px] font-semibold uppercase ${
                                post.published
                                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                              }`}
                            >
                              {post.published ? 'Published' : 'Draft'}
                            </span>
                            <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#F8FAFC]">
                              {post.title}
                            </h3>
                            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                              {formatPostDate(post.updated_at)}
                            </p>
                          </button>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[#2A354D]/70 pt-2.5 text-xs">
                          <button
                            type="button"
                            onClick={() => editPost(post)}
                            className="inline-flex items-center gap-1 text-[#CBD5E1] hover:text-[#FBBF24]"
                          >
                            <FilePenLine className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          {post.published && (
                            <a
                              href={`/blog/${post.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate(`/blog/${post.slug}`);
                              }}
                              className="inline-flex items-center gap-1 text-[#7DD3FC] hover:text-[#FBBF24]"
                            >
                              View
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {confirmDeleteId === post.id ? (
                            <span className="ml-auto inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleDeletePost(post.id)}
                                className="font-semibold text-red-400 hover:text-red-300"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="text-[#CBD5E1] hover:text-[#F8FAFC]"
                              >
                                Cancel
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(post.id)}
                              className="ml-auto inline-flex items-center gap-1 text-[#94A3B8] hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </aside>

            {/* Editor Panel (full-width and first on mobile) */}
            <div className="order-1 lg:order-2 lg:col-span-8">
              <div className="rich-card rounded-2xl p-4 sm:p-7">
                <div className="relative z-10 space-y-5">
                  <div className="flex flex-col gap-3 border-b border-[#2A354D] pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-col sm:items-start sm:gap-0.5">
                      <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                        {editor.id ? 'Edit Post' : 'New Post'}
                      </h2>
                      {localSavedAt && (
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                          <span>
                            {restoredDraft ? 'Restored local draft' : 'Saved locally'} ·{' '}
                            {formatSavedTime(localSavedAt)}
                          </span>
                          <button
                            type="button"
                            onClick={discardLocalDraft}
                            className="font-medium text-[#FBBF24] underline underline-offset-2 hover:text-[#FDE68A]"
                          >
                            Discard
                          </button>
                        </div>
                      )}
                    </div>

                    <div
                      role="tablist"
                      aria-label="Editor view"
                      className="grid w-full grid-cols-2 items-center gap-1 rounded-lg border border-[#2A354D] bg-[#0F1624] p-1 sm:flex sm:w-auto"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'write'}
                        onClick={() => setMode('write')}
                        className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium sm:min-h-[38px] ${
                          mode === 'write'
                            ? 'bg-[#22304A] text-[#FBBF24]'
                            : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                        }`}
                      >
                        <FilePenLine className="h-4 w-4" />
                        Write
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'preview'}
                        onClick={() => setMode('preview')}
                        className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium sm:min-h-[38px] ${
                          mode === 'preview'
                            ? 'bg-[#22304A] text-[#FBBF24]'
                            : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                        }`}
                      >
                        <Eye className="h-4 w-4" />
                        Preview
                      </button>
                    </div>
                  </div>

                  {feedback && (
                    <p
                      role="status"
                      className={`rounded-md border px-3.5 py-2.5 text-sm ${
                        feedback.type === 'success'
                          ? 'border-emerald-500/40 bg-emerald-950/40 text-emerald-200'
                          : 'border-red-500/40 bg-red-950/40 text-red-200'
                      }`}
                    >
                      {feedback.text}
                    </p>
                  )}

                  {mode === 'write' ? (
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="post-title" className="block text-sm font-medium text-[#E2E8F0]">
                          Title
                        </label>
                        <input
                          id="post-title"
                          type="text"
                          value={editor.title}
                          onChange={(e) => handleTitleChange(e.target.value)}
                          placeholder="Post title"
                          className="mt-1.5 h-11 w-full rounded-md border border-[#334361] bg-[#0F1624] px-3.5 text-base text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#FBBF24] focus:outline-none"
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="post-slug" className="block text-sm font-medium text-[#E2E8F0]">
                            Slug
                          </label>
                          <input
                            id="post-slug"
                            type="text"
                            value={editor.slug}
                            onChange={(e) =>
                              setEditor((prev) => ({
                                ...prev,
                                slug: e.target.value,
                                slugTouched: true,
                              }))
                            }
                            placeholder="my-post-url"
                            className="mt-1.5 h-11 w-full rounded-md border border-[#334361] bg-[#0F1624] px-3 font-mono text-base text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#FBBF24] focus:outline-none sm:text-sm"
                          />
                        </div>

                        <div>
                          <label htmlFor="post-category" className="block text-sm font-medium text-[#E2E8F0]">
                            Category (optional)
                          </label>
                          <input
                            id="post-category"
                            type="text"
                            value={editor.category}
                            onChange={(e) =>
                              setEditor((prev) => ({ ...prev, category: e.target.value }))
                            }
                            placeholder="Statistics, Python, Notes"
                            className="mt-1.5 h-11 w-full rounded-md border border-[#334361] bg-[#0F1624] px-3 text-base text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#FBBF24] focus:outline-none sm:text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="post-summary" className="block text-sm font-medium text-[#E2E8F0]">
                          Summary
                        </label>
                        <textarea
                          id="post-summary"
                          rows={2}
                          value={editor.summary}
                          onChange={(e) =>
                            setEditor((prev) => ({ ...prev, summary: e.target.value }))
                          }
                          placeholder="Short summary shown on the blog card"
                          className="mt-1.5 w-full rounded-md border border-[#334361] bg-[#0F1624] px-3.5 py-2.5 text-base text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#FBBF24] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label htmlFor="post-content" className="block text-sm font-medium text-[#E2E8F0]">
                          Content (Markdown)
                        </label>
                        <textarea
                          id="post-content"
                          rows={12}
                          value={editor.content}
                          onChange={(e) =>
                            setEditor((prev) => ({ ...prev, content: e.target.value }))
                          }
                          placeholder="Write your post in Markdown…"
                          className="mt-1.5 min-h-[260px] w-full rounded-md border border-[#334361] bg-[#0F1624] px-3.5 py-3 font-mono text-base leading-relaxed text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#FBBF24] focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="min-h-[340px] rounded-xl border border-[#2A354D] bg-[#0F1624] p-6">
                      <p className="text-xs font-medium text-[#7DD3FC]">
                        {editor.category || 'Uncategorized'}
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC]">
                        {editor.title || 'Untitled post'}
                      </h3>
                      {editor.summary && (
                        <p className="mt-3 text-base text-[#CBD5E1]">{editor.summary}</p>
                      )}
                      <hr className="my-6 border-[#2A354D]" />
                      {editor.content.trim() ? (
                        <MarkdownContent content={editor.content} />
                      ) : (
                        <p className="text-sm italic text-[#94A3B8]">Nothing to preview yet.</p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 border-t border-[#2A354D] pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => savePost(false)}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border border-[#3B4B6B] bg-[#182032] px-5 text-base font-medium text-[#F8FAFC] transition-colors hover:border-[#7DD3FC] hover:text-[#7DD3FC] disabled:opacity-60 sm:w-auto sm:text-sm"
                    >
                      <Save className="h-4 w-4" />
                      Save Draft
                    </button>

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => savePost(true)}
                      className="btn-ember-gradient inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md px-5 text-base font-semibold disabled:opacity-60 sm:w-auto sm:text-sm"
                    >
                      <Send className="h-4 w-4" />
                      {editor.published ? 'Update Published' : 'Publish'}
                    </button>

                    {editor.id && editor.published && (
                      <a
                        href={`/blog/${editor.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blog/${editor.slug}`);
                        }}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-medium text-[#7DD3FC] hover:text-[#FBBF24] sm:ml-auto"
                      >
                        Open Live Post
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
