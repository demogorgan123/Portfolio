import { useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Check, Copy } from 'lucide-react';

function safeUrlTransform(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('#') || (trimmed.startsWith('/') && !trimmed.startsWith('//'))) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

function CodeBlock({ className, children }: { className?: string; children?: ReactNode }) {
  const [copied, setCopied] = useState(false);
  const codeText = String(children ?? '').replace(/\n$/, '');
  const langMatch = /language-([a-zA-Z0-9_+-]+)/.exec(className || '');
  const label = langMatch ? langMatch[1] : 'code';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-lg border border-[#2A354D] bg-[#0B0F17]">
      <div className="flex items-center justify-between gap-4 border-b border-[#2A354D] px-4 py-2">
        <span className="font-mono text-xs text-[#7DD3FC]">{label}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:text-[#FBBF24]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#FBBF24]" />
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
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-[#E2E8F0]">
        <code>{codeText}</code>
      </pre>
    </div>
  );
}

interface MarkdownContentProps {
  content: string;
}

/**
 * Renders Markdown strictly as safe React elements — raw HTML is skipped and unsafe URL schemes are stripped.
 */
export function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="space-y-4 text-base leading-[1.78] text-[#E2E8F0]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        urlTransform={safeUrlTransform}
        components={{
          h1: ({ children }) => (
            <h1 className="mt-8 mb-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC]">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mt-8 mb-3 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mt-6 mb-2 font-display text-xl font-semibold text-[#FDE68A]">
              {children}
            </h3>
          ),
          p: ({ children }) => <p className="leading-[1.78] text-[#E2E8F0]">{children}</p>,
          ul: ({ children }) => (
            <ul className="my-4 list-disc space-y-1.5 pl-6 text-[#E2E8F0] marker:text-[#FBBF24]">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-4 list-decimal space-y-1.5 pl-6 text-[#E2E8F0] marker:text-[#FBBF24]">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          blockquote: ({ children }) => (
            <blockquote className="my-5 border-l-2 border-[#FBBF24] bg-[#121B2E]/60 px-4 py-3 italic text-[#CBD5E1]">
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => {
            const safeHref = href ? safeUrlTransform(href) : '';
            if (!safeHref) return <span>{children}</span>;
            const isExternal = safeHref.startsWith('http://') || safeHref.startsWith('https://');
            return (
              <a
                href={safeHref}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="font-medium text-[#7DD3FC] underline decoration-[#7DD3FC]/50 underline-offset-4 transition-colors hover:text-[#FBBF24] hover:decoration-[#FBBF24]"
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            const safeSrc = src ? safeUrlTransform(src) : '';
            if (!safeSrc) return null;
            return (
              <img
                src={safeSrc}
                alt={alt || ''}
                loading="lazy"
                className="my-6 block h-auto max-w-full rounded-lg border border-[#2A354D]"
              />
            );
          },
          hr: () => <hr className="my-8 border-[#2A354D]" />,
          pre: ({ children }) => <>{children}</>,
          code: ({ className, children }) => {
            const raw = String(children ?? '');
            const isBlock = Boolean(className) || raw.includes('\n');
            if (isBlock) {
              return <CodeBlock className={className}>{raw}</CodeBlock>;
            }
            return (
              <code className="rounded bg-[#182032] px-1.5 py-0.5 font-mono text-[14px] text-[#FDE68A]">
                {raw}
              </code>
            );
          },
          table: ({ children }) => (
            <div className="my-6 overflow-x-auto rounded-lg border border-[#2A354D]">
              <table className="w-full border-collapse text-left text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-[#2A354D] bg-[#162033] text-[#F8FAFC]">{children}</thead>
          ),
          th: ({ children }) => <th className="px-4 py-2.5 font-semibold">{children}</th>,
          td: ({ children }) => (
            <td className="border-t border-[#2A354D]/70 px-4 py-2.5 text-[#CBD5E1]">{children}</td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
