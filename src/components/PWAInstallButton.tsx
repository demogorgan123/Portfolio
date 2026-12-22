import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, PlusSquare, Share, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  className?: string;
  label?: string;
}

export function PWAInstallButton({
  className = '',
  label = 'Install App',
}: PWAInstallButtonProps) {
  const { canInstall, showIOSGuide, setShowIOSGuide, promptInstall } = usePWAInstall();

  useEffect(() => {
    if (!showIOSGuide) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowIOSGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide, setShowIOSGuide]);

  if (!canInstall) return null;

  return (
    <>
      <button
        type="button"
        onClick={promptInstall}
        className={`inline-flex items-center gap-1.5 rounded-md border border-[#334361] bg-[#182032] px-3 py-1.5 text-sm font-medium text-[#FBBF24] transition-colors hover:border-[#FBBF24] hover:text-[#FDE68A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] print-hide ${className}`}
      >
        <Download className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </button>

      {showIOSGuide &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm safe-top safe-bottom safe-x print-hide"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="rich-card w-full max-w-sm rounded-2xl p-6 text-[#F1F5F9]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <h2
                    id="ios-install-title"
                    className="font-display text-lg font-bold text-[#F8FAFC]"
                  >
                    Install on iPhone or iPad
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowIOSGuide(false)}
                    aria-label="Close install instructions"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#334361] text-[#CBD5E1] transition-colors hover:border-[#FBBF24] hover:text-[#FBBF24]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22304A] font-mono text-xs font-semibold text-[#FBBF24]">
                      1
                    </span>
                    <span>
                      Tap the <Share className="inline h-4 w-4 text-[#7DD3FC] align-text-bottom" />{' '}
                      <strong className="font-semibold text-[#F8FAFC]">Share</strong> button in
                      Safari&apos;s toolbar.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22304A] font-mono text-xs font-semibold text-[#FBBF24]">
                      2
                    </span>
                    <span>
                      Scroll down and tap{' '}
                      <PlusSquare className="inline h-4 w-4 text-[#FBBF24] align-text-bottom" />{' '}
                      <strong className="font-semibold text-[#F8FAFC]">Add to Home Screen</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22304A] font-mono text-xs font-semibold text-[#FBBF24]">
                      3
                    </span>
                    <span>
                      Tap <strong className="font-semibold text-[#F8FAFC]">Add</strong> to open this
                      portfolio like an app.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 safe-bottom safe-x print-hide"
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/45 bg-[#121826]/95 px-4 py-2 text-sm font-medium text-[#FDE68A] shadow-lg backdrop-blur-md">
        <WifiOff className="h-4 w-4 shrink-0 text-[#FBBF24]" />
        <span className="whitespace-nowrap">You&apos;re offline · showing saved pages</span>
      </div>
    </div>
  );
}
