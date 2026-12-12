/**
 * src/components/ProfileLinks.jsx
 *
 * Shared row of external profile links (GitHub, LinkedIn, itch.io) with icons,
 * plus optional trailing action items (such as WhatsApp on the Contact page).
 */

import Icon from './Icon';
import links from '../data/links';

export const PROFILE_LINK_CLASS =
  'group inline-flex items-center gap-1.5 font-mono uppercase text-[12.5px] tracking-wider text-text border-b border-border pb-0.5 cursor-pointer transition-colors hover:text-accent hover:border-accent focus-visible:text-accent focus-visible:border-accent';

const SOCIAL_LINKS = [
  { name: 'GitHub', icon: 'github', href: links.github, handle: links.githubHandle },
  { name: 'LinkedIn', icon: 'linkedin', href: links.linkedin, handle: links.linkedinHandle },
  { name: 'itch.io', icon: 'itchio', href: links.itchio, handle: links.itchioHandle },
];

export default function ProfileLinks({ children }) {
  return (
    <div className="flex flex-wrap items-center gap-[18px]">
      {SOCIAL_LINKS.map((s) => (
        <a
          key={s.name}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${s.name}: ${s.handle}`}
          title={`${s.name}: ${s.handle}`}
          className={PROFILE_LINK_CLASS}
        >
          <Icon name={s.icon} size={14} className="text-accent" />
          <span>{s.name}</span>
          <Icon
            name="arrow-up-right"
            size={12}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      ))}
      {children}
    </div>
  );
}
