import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ResumeSection } from './components/ResumeSection';
import { BlogSection } from './components/BlogSection';
import { BlogPostPage } from './components/BlogPostPage';
import { AdminPage } from './components/AdminPage';
import { ContactSection } from './components/ContactSection';
import {
  DragonEmberBurst,
  FooterSnow,
  LightsEasterEgg,
  TimeRingsBackground,
} from './components/AtmosphereEffects';
import { fetchPublishedPosts, type PostRecord } from './lib/supabase';
import { HAS_RESUME_PDF, PROFILE } from './data/portfolioData';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';

function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

export default function App() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));
  const [posts, setPosts] = useState<PostRecord[]>([]);
  const [lightsActive, setLightsActive] = useState(false);
  const pressTimerRef = useRef<number | null>(null);
  const pressStartRef = useRef<{ x: number; y: number } | null>(null);

  const loadPosts = useCallback(async () => {
    const result = await fetchPublishedPosts();
    setPosts(result);
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#');
    const nextPath = normalizePath(rawPath || '/');
    const nextUrl = hash ? `${nextPath}#${hash}` : nextPath;

    window.history.pushState({}, '', nextUrl);
    setPathname(nextPath);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const activateLights = useCallback(() => setLightsActive(true), []);
  const dismissLights = useCallback(() => setLightsActive(false), []);

  const clearPressTimer = () => {
    if (pressTimerRef.current !== null) {
      window.clearTimeout(pressTimerRef.current);
      pressTimerRef.current = null;
    }
    pressStartRef.current = null;
  };

  const handleFooterPointerDown = (e: ReactPointerEvent<HTMLParagraphElement>) => {
    clearPressTimer();
    pressStartRef.current = { x: e.clientX, y: e.clientY };
    pressTimerRef.current = window.setTimeout(() => {
      pressTimerRef.current = null;
      pressStartRef.current = null;
      activateLights();
    }, 600);
  };

  const handleFooterPointerMove = (e: ReactPointerEvent<HTMLParagraphElement>) => {
    if (!pressStartRef.current) return;
    const dx = Math.abs(e.clientX - pressStartRef.current.x);
    const dy = Math.abs(e.clientY - pressStartRef.current.y);
    if (dx > 10 || dy > 10) {
      clearPressTimer();
    }
  };

  // Hidden /admin route (not linked in navigation or footer)
  if (pathname === '/admin') {
    return (
      <>
        <AdminPage onNavigate={navigate} onPostsChanged={loadPosts} />
        <OfflineIndicator />
      </>
    );
  }

  const blogSlugMatch = pathname.match(/^\/blog\/([^/]+)$/);
  const activeSlug = blogSlugMatch ? decodeURIComponent(blogSlugMatch[1]) : null;
  const hasPublishedPosts = posts.length > 0;

  return (
    <div className="relative min-h-screen bg-[#0D111A] text-[#F1F5F9]">
      <TimeRingsBackground />
      <DragonEmberBurst />
      <LightsEasterEgg
        active={lightsActive}
        onActivate={activateLights}
        onDismiss={dismissLights}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#FBBF24] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0F17]"
      >
        Skip to main content
      </a>

      <Navbar showBlog={hasPublishedPosts} onNavigate={navigate} />

      <main id="main-content" className="relative z-10">
        {activeSlug ? (
          <BlogPostPage slug={activeSlug} posts={posts} onNavigate={navigate} />
        ) : (
          <>
            <HeroSection />
            <ProjectsSection />
            <SkillsSection />
            <ResumeSection />
            <BlogSection
              posts={posts}
              onOpenPost={(slug) => navigate(`/blog/${slug}`)}
            />
            <ContactSection hasBlogPosts={hasPublishedPosts} />
          </>
        )}
      </main>

      <footer className="relative z-10 overflow-hidden border-t border-[#2A354D] bg-[#121826] pt-9 pb-[calc(2.25rem+env(safe-area-inset-bottom,0px))] safe-x">
        <FooterSnow />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-sm text-[#CBD5E1] sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p
            onPointerDown={handleFooterPointerDown}
            onPointerMove={handleFooterPointerMove}
            onPointerUp={clearPressTimer}
            onPointerCancel={clearPressTimer}
            onPointerLeave={clearPressTimer}
            className="select-none"
          >
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.affiliation}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
            >
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#7DD3FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DD3FC] rounded-sm"
            >
              LinkedIn
            </a>
            {HAS_RESUME_PDF && (
              <a
                href={PROFILE.links.resumePdf}
                download="Sumit_Kumar_Resume.pdf"
                className="transition-colors hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
              >
                Download Resume
              </a>
            )}
            <PWAInstallButton />
            <a
              href={activeSlug ? '/' : '#top'}
              onClick={
                activeSlug
                  ? (e) => {
                      e.preventDefault();
                      navigate('/');
                    }
                  : undefined
              }
              className="inline-flex items-center gap-1 transition-colors hover:text-[#FBBF24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-sm"
            >
              {activeSlug ? 'Home' : 'Back to top'}
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
