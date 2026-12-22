import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SectionHeadingRule } from './AtmosphereEffects';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const visibleGroups =
    activeCategory === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === activeCategory);

  const tabs = ['All', ...SKILL_GROUPS.map((g) => g.category)];

  return (
    <section id="skills" className="border-b border-[#232730] bg-[#0B0D10]/85 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">03. Skills</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Programming, Statistics &amp; Tools
            </h2>
            <SectionHeadingRule />
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#232730] bg-[#101216] p-1 w-fit max-w-full"
          >
            {tabs.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    isActive
                      ? 'bg-[#1C2029] text-[#F2B705]'
                      : 'text-[#A1A7B4] hover:text-[#F4F4F6]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl border border-[#232730] bg-[#101216] p-6"
            >
              <h3 className="border-b border-[#232730] pb-3 font-display text-base font-semibold text-[#F4F4F6]">
                {group.category}
              </h3>

              <ul className="mt-4 space-y-2.5 text-sm text-[#D0D5DE]">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
