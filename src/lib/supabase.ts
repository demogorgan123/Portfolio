import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const ADMIN_EMAIL = 'sumitkumar739382@gmail.com';

export interface PostRecord {
  id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  content: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

const rawUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

function cleanEnvValue(value: string | undefined): string {
  return (value ?? '').trim().replace(/^['"]|['"]$/g, '');
}

function isValidHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

const supabaseUrl = cleanEnvValue(rawUrl);
const supabaseAnonKey = cleanEnvValue(rawAnonKey);

function createSafeSupabaseClient(): SupabaseClient | null {
  if (!isValidHttpUrl(supabaseUrl) || !supabaseAnonKey) {
    return null;
  }
  try {
    return createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  } catch {
    return null;
  }
}

export const supabase: SupabaseClient | null = createSafeSupabaseClient();
export const isSupabaseConfigured = supabase !== null;

const FETCH_TIMEOUT_MS = 6000;

function withTimeout<T>(promise: PromiseLike<T>, ms = FETCH_TIMEOUT_MS): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error('Request timed out'));
    }, ms);
    Promise.resolve(promise).then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      }
    );
  });
}

export async function fetchPublishedPosts(): Promise<PostRecord[]> {
  if (!supabase) return [];
  try {
    const { data, error } = await withTimeout(
      supabase
        .from('posts')
        .select('id, title, slug, summary, category, content, published, created_at, updated_at')
        .eq('published', true)
        .order('created_at', { ascending: false })
    );
    if (error || !Array.isArray(data)) return [];
    return data as PostRecord[];
  } catch {
    return [];
  }
}

export async function fetchPublishedPostBySlug(slug: string): Promise<PostRecord | null> {
  if (!supabase || !slug) return null;
  try {
    const { data, error } = await withTimeout(
      supabase
        .from('posts')
        .select('id, title, slug, summary, category, content, published, created_at, updated_at')
        .eq('published', true)
        .eq('slug', slug)
        .maybeSingle()
    );
    if (error || !data) return null;
    return data as PostRecord;
  } catch {
    return null;
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

export function isAdminEmail(email: string | undefined | null): boolean {
  return (email ?? '').trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
}

export function formatPostDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function estimateReadTime(markdown: string): string {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
}
