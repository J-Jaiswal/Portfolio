/**
 * src/pages/ToolkitPage.jsx
 *
 * 02 TOOLKIT (/toolkit)
 *
 * Features:
 *   - Compact, scannable skill chips grouped by category:
 *     Game dev, AI integration, Backend, Tools.
 *   - Skills rendered in the exact order defined in src/data/skills.js.
 *   - Single shared detail panel below all groups with hover/focus preview,
 *     click/tap pin toggle, Escape-to-unpin, and /games/:id case study links.
 *   - Reads all data from src/data/skills.js.
 */

import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../layout/PageLayout';
import Icon from '../components/Icon';
import { SKILL_GROUPS } from '../data/skills';
import { isPlaceholder } from '../utils/placeholders';

const GROUP_ORDER = ['game-dev', 'ai-integration', 'backend', 'tools'];

export default function ToolkitPage() {
  const [hoveredSkillName, setHoveredSkillName] = useState(null);
  const [focusedSkillName, setFocusedSkillName] = useState(null);
  const [pinnedSkillName, setPinnedSkillName] = useState(null);
  const pointerDownRef = useRef(false);

  /* Clear pinned skill on Escape without blocking PageLayout when unpinned */
  useEffect(() => {
    if (!pinnedSkillName) return undefined;

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        if (document.querySelector('[role="dialog"]')) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        setPinnedSkillName(null);
      }
    }

    window.addEventListener('keydown', handleKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', handleKeyDown, { capture: true });
  }, [pinnedSkillName]);

  const orderedGroups = [...SKILL_GROUPS].sort((a, b) => {
    const idxA = GROUP_ORDER.indexOf(a.id);
    const idxB = GROUP_ORDER.indexOf(b.id);
    const rankA = idxA === -1 ? GROUP_ORDER.length : idxA;
    const rankB = idxB === -1 ? GROUP_ORDER.length : idxB;
    return rankA - rankB;
  });

  const allSkills = orderedGroups.flatMap((group) => group.skills || []);
  const activeSkillName = hoveredSkillName ?? focusedSkillName ?? pinnedSkillName;
  const activeSkill = activeSkillName
    ? allSkills.find((skill) => skill.name === activeSkillName) ?? null
    : null;

  const activeDescription = activeSkill?.description?.trim() || '';
  const activeUsedIn = Array.isArray(activeSkill?.usedIn) ? activeSkill.usedIn : [];

  return (
    <PageLayout
      label="02 / TOOLKIT"
      title="Toolkit"
      description="Skills and technologies I've worked with."
      compactHeader
    >
      <div className="flex flex-col gap-8">

        {/* ── Skill Groups ──────────────────────────────────────────────── */}
        <div className="flex flex-col gap-7">
          {orderedGroups.map((group, groupIndex) => {
            const validSkills = (group.skills || []).filter(
              (skill) => !isPlaceholder(skill.name, 'skills.js', `${group.id}.${skill.name}`)
            );
            if (validSkills.length === 0) return null;

            return (
              <section
                key={group.id}
                aria-labelledby={`group-${group.id}`}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-border">
                  <span className="font-mono text-xs text-accent">0{groupIndex + 1} //</span>
                  <h2
                    id={`group-${group.id}`}
                    className="font-heading text-2xl font-bold uppercase tracking-wider text-text"
                  >
                    {group.name}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {validSkills.map((skill) => {
                    const isPinned = pinnedSkillName === skill.name;

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        aria-pressed={isPinned}
                        onPointerDown={() => {
                          pointerDownRef.current = true;
                          requestAnimationFrame(() => {
                            pointerDownRef.current = false;
                          });
                        }}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'touch') return;
                          setHoveredSkillName(skill.name);
                        }}
                        onPointerLeave={(e) => {
                          if (e.pointerType === 'touch') return;
                          setHoveredSkillName((prev) => (prev === skill.name ? null : prev));
                        }}
                        onFocus={() => {
                          if (pointerDownRef.current) {
                            pointerDownRef.current = false;
                            return;
                          }
                          setFocusedSkillName(skill.name);
                        }}
                        onBlur={() => {
                          setFocusedSkillName((prev) => (prev === skill.name ? null : prev));
                        }}
                        onClick={() => {
                          pointerDownRef.current = false;
                          setPinnedSkillName((prev) => (prev === skill.name ? null : skill.name));
                        }}
                        className={[
                          'font-mono uppercase text-[12.5px] tracking-wider rounded-md border px-3 py-1.5 cursor-pointer select-none',
                          'transition-colors duration-[120ms] motion-reduce:transition-none',
                          'bg-surface border-border text-text hover:bg-surface-raised hover:border-text-muted focus-visible:bg-surface-raised focus-visible:border-text-muted',
                          isPinned ? 'ring-1 ring-text' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* ── Single Shared Detail Panel ────────────────────────────────── */}
        <section
          aria-label="Skill details"
          aria-live="polite"
          className="bg-surface border border-border border-l-[3px] border-l-accent px-4 py-3.5 min-h-[74px] flex flex-col justify-center"
        >
          {activeSkill ? (
            <div className="flex flex-col gap-1">
              <p className="font-heading text-xl font-bold uppercase tracking-wider text-text leading-tight">
                {activeSkill.name}
              </p>

              {activeDescription && (
                <p className="font-body text-sm text-text-muted leading-relaxed">
                  {activeDescription}
                </p>
              )}

              {activeUsedIn.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  {activeUsedIn.map((gameId) => (
                    <Link
                      key={gameId}
                      to={`/games/${gameId}`}
                      className="inline-flex items-center gap-1 font-mono text-[0.7rem] uppercase tracking-wider px-2 py-1 bg-surface-raised border border-border text-text-muted hover:border-accent hover:text-accent transition-colors duration-[120ms] motion-reduce:transition-none rounded-none"
                      title={`View ${gameId} case study`}
                    >
                      <span>{gameId}</span>
                      <Icon name="arrow-up-right" size={12} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="font-body text-sm text-text-muted">
              Hover or tap a skill to see where it was used.
            </p>
          )}
        </section>

      </div>
    </PageLayout>
  );
}
