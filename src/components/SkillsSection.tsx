import { useState } from 'react';
import { ArrowRight, BookOpen, FolderKanban } from 'lucide-react';
import {
  BLOG_POSTS,
  PROFILE,
  PROJECTS,
  SKILLS,
  type SkillCategory,
} from '../data/portfolioData';

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Statistics',
  'Python & Data',
  'Research Tools',
  'Leadership',
];

interface SkillsSectionProps {
  onOpenProject: (projectId: string) => void;
  onOpenBlog: (blogId: string) => void;
}

export function SkillsSection({ onOpenProject, onOpenBlog }: SkillsSectionProps) {
  const [category, setCategory] = useState<SkillCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[0].id);

  const visibleSkills =
    category === 'All' ? SKILLS : SKILLS.filter((s) => s.category === category);

  const activeSkill =
    visibleSkills.find((s) => s.id === selectedSkillId) ?? visibleSkills[0] ?? SKILLS[0];

  const relatedProjects = PROJECTS.filter((p) =>
    activeSkill.relatedProjectIds.includes(p.id)
  );
  const relatedPosts = BLOG_POSTS.filter((b) => activeSkill.relatedBlogIds.includes(b.id));

  const handleCategoryChange = (next: SkillCategory) => {
    setCategory(next);
    const firstMatch = next === 'All' ? SKILLS[0] : SKILLS.find((s) => s.category === next);
    if (firstMatch) setSelectedSkillId(firstMatch.id);
  };

  return (
    <section id="skills" className="border-b border-[#232730] bg-[#0B0D10] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#F2B705]">02. Interactive Skills Matrix</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F6] sm:text-4xl">
              Statistical Foundations &amp; Tooling
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A7B4] sm:text-base">
              Select any capability to inspect where it has been applied in research, competitions,
              and leadership roles — with direct links to related projects and notes.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="mt-8 flex flex-wrap items-center gap-1 rounded-lg border border-[#232730] bg-[#101216] p-1 w-fit max-w-full"
        >
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                  isActive
                    ? 'bg-[#1C2029] text-[#F2B705]'
                    : 'text-[#A1A7B4] hover:text-[#F4F4F6]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Split Interactive Matrix + Live Evidence Inspector */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
            {visibleSkills.map((skill) => {
              const isSelected = activeSkill.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    isSelected
                      ? 'border-[#F2B705] bg-[#16191F]'
                      : 'border-[#232730] bg-[#101216] hover:border-[#3A4150] hover:bg-[#14171D]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p
                        className={`font-display text-sm font-semibold ${
                          isSelected ? 'text-[#F2B705]' : 'text-[#F4F4F6]'
                        }`}
                      >
                        {skill.name}
                      </p>
                      <p className="mt-1 text-xs text-[#787F8E]">
                        {skill.category}
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        {skill.contextLabel}
                      </p>
                    </div>
                  </div>

                  {/* Clean 5-segment focus meter (no arbitrary percentages) */}
                  <div
                    className="mt-4 flex items-center gap-1"
                    aria-label={`Practice depth ${skill.strength} of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((step) => (
                      <span
                        key={step}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          step <= skill.strength
                            ? isSelected
                              ? 'bg-[#F2B705]'
                              : 'bg-[#6F7889]'
                            : 'bg-[#1F242D]'
                        }`}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Evidence Inspector Panel */}
          <aside className="rounded-xl border border-[#232730] bg-[#101216] p-6 lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs text-[#787F8E]">
              {activeSkill.category}
              <span className="mx-2" aria-hidden="true">·</span>
              {activeSkill.contextLabel}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F4F6]">
              {activeSkill.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A7B4]">
              {activeSkill.description}
            </p>

            <div className="mt-6 border-t border-[#232730] pt-5">
              <p className="text-xs font-medium text-[#787F8E]">Applied Evidence</p>
              <ul className="mt-3 space-y-2 text-sm text-[#D0D5DE]">
                {activeSkill.appliedIn.map((ev) => (
                  <li key={ev} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F2B705] shrink-0" aria-hidden="true" />
                    <span>{ev}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedProjects.length > 0 && (
              <div className="mt-6 border-t border-[#232730] pt-5">
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#787F8E]">
                  <FolderKanban className="h-3.5 w-3.5" />
                  Related Projects
                </p>
                <div className="mt-3 space-y-2">
                  {relatedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        onOpenProject(proj.id);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-md border border-[#232730] bg-[#0B0D11] px-3.5 py-2.5 text-left text-xs font-medium text-[#F4F4F6] transition-colors hover:border-[#F2B705] hover:text-[#F2B705]"
                    >
                      <span className="truncate">{proj.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {relatedPosts.length > 0 && (
              <div className="mt-5 border-t border-[#232730] pt-5">
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#787F8E]">
                  <BookOpen className="h-3.5 w-3.5" />
                  Related Notes
                </p>
                <div className="mt-3 space-y-2">
                  {relatedPosts.map((post) => (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => {
                        onOpenBlog(post.id);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-md border border-[#232730] bg-[#0B0D11] px-3.5 py-2.5 text-left text-xs font-medium text-[#D0D5DE] transition-colors hover:border-[#F2B705] hover:text-[#F2B705]"
                    >
                      <span className="truncate">{post.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Languages row */}
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#232730] pt-6 text-sm">
          <span className="text-xs font-medium text-[#787F8E]">Spoken Languages</span>
          {PROFILE.languages.map((lang) => (
            <div key={lang.name} className="text-[#D0D5DE]">
              <span className="font-medium text-[#F4F4F6]">{lang.name}</span>
              <span className="mx-2 text-[#454C5B]" aria-hidden="true">·</span>
              <span className="text-xs text-[#787F8E]">{lang.proficiency}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
