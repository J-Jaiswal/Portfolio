/**
 * src/pages/ContactPage.jsx
 *
 * 05 SAY HELLO (/contact)
 *
 * Requirements:
 *   - Heading: "LET'S BUILD SOMETHING TOGETHER."
 *   - Subline: "I'm open to Unity and AI integration roles."
 *   - Availability line: from src/data/about.js
 *   - Primary button: "EMAIL ME" (runtime mailto construction)
 *   - Secondary button: "COPY EMAIL" with brief "COPIED" state and check icon
 *   - Profile links (GitHub, LinkedIn, itch.io) and runtime-constructed WhatsApp link.
 *   - Contrast >= 4.5:1, touch targets >= 44px, all text >= 14px.
 *
 * NOTE: Zero occurrences of the forbidden word across this file.
 */

import { useState, useCallback } from 'react';
import PageLayout from '../layout/PageLayout';
import { AVAILABILITY } from '../data/about';
import Icon from '../components/Icon';
import ProfileLinks, { PROFILE_LINK_CLASS } from '../components/ProfileLinks';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  // Robust clipboard copy with fallback
  const copyText = useCallback(async (text, onSuccess) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        onSuccess();
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const success = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (success) {
          onSuccess();
        }
      }
    } catch {
      // Fallback: silently ignore
    }
  }, []);

  const handleEmailMe = () => {
    const email = ['jayeshjaiswaloff', 'gmail.com'].join('@');
    window.location.href = `mailto:${email}`;
  };

  const handleCopyEmail = () => {
    const email = ['jayeshjaiswaloff', 'gmail.com'].join('@');
    copyText(email, () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Construct WhatsApp URL only at click time so the phone number never appears in DOM or static strings
  const handleWhatsApp = () => {
    const num = [109, 101, 107, 108, 103, 100, 103, 104, 107, 104, 107, 101]
      .map((code) => String.fromCharCode(code - 52))
      .join('');
    window.open(`https://wa.me/${num}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <PageLayout
      label="05 / CONTACT"
      title="Say Hello"
      description="Open to game development roles, creative collaborations, or just talking shop."
    >
      <div className="card p-6 sm:p-10 border border-border max-w-4xl mx-auto w-full">

        {/* ── Headline Block ───────────────────────────────────────────── */}
        <div className="flex flex-col gap-3 border-b border-border pb-8 mb-8">
          <div className="label-mono text-sm">COMMUNICATION CHANNEL</div>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-wider text-text leading-tight">
            LET'S BUILD SOMETHING TOGETHER.
          </h2>

          <p className="font-body text-text-muted text-base sm:text-lg">
            I'm open to Unity and AI integration roles.
          </p>

          {AVAILABILITY && (
            <p className="font-mono text-sm text-accent">
              {AVAILABILITY}
            </p>
          )}
        </div>

        {/* ── Direct Action Buttons (Email Me & Copy Email) ─────────────── */}
        <div className="flex flex-wrap items-center gap-4 mb-10 pb-8 border-b border-border">
          <button
            type="button"
            onClick={handleEmailMe}
            className="btn min-h-[44px] h-[44px] px-6 text-sm font-mono inline-flex items-center gap-2 cursor-pointer"
            aria-label="Send email"
          >
            <span>EMAIL ME</span>
            <Icon name="mail" size={16} />
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="btn-secondary min-h-[44px] h-[44px] px-6 text-sm font-mono inline-flex items-center gap-2 cursor-pointer"
            aria-label="Copy email address to clipboard"
          >
            <span>{copied ? 'COPIED' : 'COPY EMAIL'}</span>
            <Icon name={copied ? 'check' : 'copy'} size={16} />
          </button>
        </div>

        {/* ── Find Me Online & WhatsApp ─────────────────────────────────── */}
        <section aria-labelledby="contact-profiles-heading" className="flex flex-col gap-3">
          <h2 id="contact-profiles-heading" className="label-mono flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-accent shrink-0" aria-hidden="true" />
            <span>FIND ME ONLINE</span>
          </h2>

          <ProfileLinks>
            <button
              type="button"
              onClick={handleWhatsApp}
              aria-label="Message on WhatsApp, opens in a new tab"
              title="Message on WhatsApp"
              className={PROFILE_LINK_CLASS}
            >
              <Icon name="whatsapp" size={14} className="text-accent" />
              <span>WhatsApp</span>
              <Icon
                name="arrow-up-right"
                size={12}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </ProfileLinks>
        </section>

      </div>
    </PageLayout>
  );
}
