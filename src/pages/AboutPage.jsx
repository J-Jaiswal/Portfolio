/**
 * src/pages/AboutPage.jsx
 *
 * 01 ABOUT ME (/about)
 *
 * Layout:
 *   - Two columns on md+: fixed 256px profile frame on the left, content on the right.
 *   - Left: 1px-bordered photo frame with corner notch, name in footer, and monogram fallback.
 *   - Right: Brief paragraph, HOW I WORK, HOW I LEARN, conditional RECOMMENDATIONS, and FIND ME ONLINE.
 *   - Reads all content from src/data/about.js and src/data/links.js.
 *
 * NOTE: Zero occurrences of the forbidden word across this file.
 */

import { useState } from 'react';
import PageLayout from '../layout/PageLayout';
import {
  PROFILE,
  BIO,
  POSITIONING,
  howIWork,
  HOW_I_LEARN,
  recommendations,
} from '../data/about';
import links from '../data/links';
import { isPlaceholder } from '../utils/placeholders';
import Icon from '../components/Icon';

function SectionLabel({ id, children }) {
  return (
    <h2 id={id} className="label-mono flex items-center gap-2 mb-3">
      <span className="w-1.5 h-1.5 bg-accent shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </h2>
  );
}

export default function AboutPage() {
  const [imgError, setImgError] = useState(false);

  const activeRecommendations = (recommendations || []).filter(
    (rec, idx) =>
      !isPlaceholder(rec.quote, 'about.js', `recommendations[${idx}].quote`) &&
      !isPlaceholder(rec.name, 'about.js', `recommendations[${idx}].name`)
  );

  const socialLinks = [
    {
      name: 'GitHub',
      href: links.github,
      handle: links.githubHandle,
    },
    {
      name: 'LinkedIn',
      href: links.linkedin,
      handle: links.linkedinHandle,
    },
    {
      name: 'itch.io',
      href: links.itchio,
      handle: links.itchioHandle,
    },
  ];

  return (
    <PageLayout
      label="01 / ABOUT"
      title="About Me"
      description={POSITIONING}
      compactHeader
    >
      <div className="grid grid-cols-1 md:grid-cols-[256px_minmax(0,1fr)] gap-6 md:gap-10 items-start">

        {/* ── Left Column: Profile Frame ────────────────────────────────── */}
        <div className="w-full max-w-[256px] md:w-[256px] md:sticky md:top-20 md:self-start">
          <div className="card p-2 corner-notch bg-surface border border-border">
            <div
              className={[
                'w-full bg-bg border border-border overflow-hidden relative flex items-center justify-center',
                !imgError ? 'aspect-[4/5]' : 'h-[190px]',
              ].join(' ')}
            >
              {!imgError ? (
                <img
                  src="/media/profile-image.jpeg"
                  alt={PROFILE.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-surface-raised p-4 text-center select-none">
                  <div
                    aria-hidden="true"
                    className="w-16 h-16 border border-accent bg-accent-dim flex items-center justify-center font-heading text-2xl font-bold text-accent mb-3"
                  >
                    {PROFILE.initials}
                  </div>
                  <span className="font-mono text-[0.7rem] text-text-muted uppercase tracking-wider text-center leading-snug">
                    {PROFILE.role}
                  </span>
                </div>
              )}
            </div>

            <div className="px-2 pt-2.5 pb-1 flex items-center text-accent font-mono text-[0.7rem] uppercase tracking-wider">
              <span>{PROFILE.name}</span>
            </div>
          </div>
        </div>

        {/* ── Right Column: Narrative & Links ───────────────────────────── */}
        <div className="flex flex-col min-w-0">

          {/* Brief */}
          <p className="font-body text-[17px] leading-relaxed text-text max-w-[72ch] mb-8">
            {BIO}
          </p>

          {/* HOW I WORK */}
          <section aria-labelledby="how-i-work-heading">
            <SectionLabel id="how-i-work-heading">HOW I WORK</SectionLabel>

            <p className="font-body text-[15px] leading-relaxed text-text-muted mb-3">
              {howIWork.intro}
            </p>

            <ul>
              {howIWork.items.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-baseline gap-4 py-3 border-t border-border last:border-b"
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-accent w-24 shrink-0">
                    {entry.tag}
                  </span>
                  <span className="font-body text-base leading-relaxed text-text min-w-0">
                    {entry.text}
                  </span>
                </li>
              ))}
            </ul>

            <p className="font-body text-base leading-relaxed text-text mt-4 mb-8">
              {howIWork.closing}
            </p>
          </section>

          {/* HOW I LEARN */}
          <section aria-labelledby="how-i-learn-heading" className="mb-8">
            <SectionLabel id="how-i-learn-heading">HOW I LEARN</SectionLabel>

            {HOW_I_LEARN.map((paragraph, idx) => (
              <p
                key={idx}
                className={[
                  'font-body leading-relaxed max-w-[72ch]',
                  idx === 0 ? 'text-base text-text mb-3' : 'text-[15px] text-text-muted',
                ].join(' ')}
              >
                {paragraph}
              </p>
            ))}
          </section>

          {/* RECOMMENDATIONS (hidden while empty) */}
          {activeRecommendations.length > 0 && (
            <section aria-labelledby="recommendations-heading" className="mb-8">
              <SectionLabel id="recommendations-heading">RECOMMENDATIONS</SectionLabel>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeRecommendations.map((rec, idx) => (
                  <div
                    key={rec.name || idx}
                    className="card p-5 sm:p-6 border border-border flex flex-col justify-between gap-4 hover:border-accent transition-colors"
                  >
                    <blockquote className="font-body text-sm sm:text-base text-text italic leading-relaxed">
                      &ldquo;{rec.quote}&rdquo;
                    </blockquote>
                    <div className="flex flex-col border-t border-border/60 pt-3 font-mono text-xs">
                      <span className="text-text font-semibold uppercase tracking-wider">
                        {rec.name}
                      </span>
                      {rec.role && (
                        <span className="text-text-muted text-[0.7rem] uppercase tracking-wider mt-0.5">
                          {rec.role}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* FIND ME ONLINE */}
          <section aria-labelledby="social-heading">
            <SectionLabel id="social-heading">FIND ME ONLINE</SectionLabel>

            <div className="flex flex-wrap items-center gap-[18px]">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name}: ${s.handle}`}
                  title={`${s.name}: ${s.handle}`}
                  className="group inline-flex items-center gap-1.5 font-mono uppercase text-[12.5px] tracking-wider text-text border-b border-border pb-0.5 transition-colors hover:text-accent hover:border-accent focus-visible:text-accent focus-visible:border-accent"
                >
                  <span>{s.name}</span>
                  <Icon
                    name="arrow-up-right"
                    size={12}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </section>

        </div>
      </div>
    </PageLayout>
  );
}
