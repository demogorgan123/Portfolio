import type { ComponentType } from 'react';
import { BarChart3, BookOpen, Code2, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

interface GroupTheme {
  icon: ComponentType<{ className?: string }>;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  dotColor: string;
}

const GROUP_THEMES: Record<string, GroupTheme> = {
  Programming: {
    icon: Code2,
    accentText: 'text-[#FBBF24]',
    accentBg: 'bg-[#FBBF24]/12',
    accentBorder: 'border-[#FBBF24]/30',
    dotColor: 'bg-[#FBBF24]',
  },
  Statistics: {
    icon: BarChart3,
    accentText: 'text-[#7DD3FC]',
    accentBg: 'bg-[#7DD3FC]/12',
    accentBorder: 'border-[#7DD3FC]/30',
    dotColor: 'bg-[#7DD3FC]',
  },
  Tools: {
    icon: Wrench,
    accentText: 'text-[#F97316]',
    accentBg: 'bg-[#F97316]/12',
    accentBorder: 'border-[#F97316]/30',
    dotColor: 'bg-[#F97316]',
  },
  Learning: {
    icon: BookOpen,
    accentText: 'text-[#38BDF8]',
    accentBg: 'bg-[#38BDF8]/12',
    accentBorder: 'border-[#38BDF8]/30',
    dotColor: 'bg-[#38BDF8]',
  },
};

const DEFAULT_THEME: GroupTheme = GROUP_THEMES.Programming;

export function SkillsSection() {
  return (
    <section id="skills" className="relative bg-[#121826]/92 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="heading-ambient-glow">
          <p className="relative z-10 text-sm font-semibold text-[#FBBF24]">03. Skills</p>
          <h2 className="gradient-heading relative z-10 mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Programming, Statistics &amp; Tools
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => {
            const theme = GROUP_THEMES[group.category] ?? DEFAULT_THEME;
            const Icon = theme.icon;
            return (
              <div
                key={group.id}
                className="rich-card rounded-xl p-6"
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-3 pb-4">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${theme.accentBg} ${theme.accentBorder} ${theme.accentText}`}
                      aria-hidden="true"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <h3 className={`font-display text-lg font-semibold ${theme.accentText}`}>
                      {group.category}
                    </h3>
                  </div>

                  <ul className="space-y-2.5 text-base text-[#E2E8F0]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 leading-snug">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${theme.dotColor} opacity-80`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
