/**
 * src/data/about.js
 *
 * Content for the About Me section page and global positioning statements.
 * All text and stats are centralized here so pages contain no hardcoded copy.
 *
 * NOTE: Zero occurrences of the forbidden word across this file.
 */

/** Global positioning statement across title screen, menu, page header, and SEO tags */
export const POSITIONING = 'Unity gameplay programmer focused on enemy AI and AI-integrated systems';

/** Current availability status line (used on /contact) */
export const AVAILABILITY = 'Open to relocation across India · Available for immediate joining';

/** Profile frame identity details */
export const PROFILE = {
  name: 'Jayesh Jaiswal',
  initials: 'JJ',
  role: 'Unity Gameplay Programmer',
};

/** Brief intro paragraph */
export const BIO =
  'I build gameplay systems and the AI behind them: enemy behavior, LLM and voice pipelines, and the architecture that keeps them easy to change. Integrated M.Tech from IIT Roorkee, 2025.';

/**
 * How I Work: Question-driven game prototypes.
 */
export const howIWork = {
  intro: 'I start with a question, not a genre, then try the unconventional route and see what happens.',
  items: [
    {
      id: 'pursuit',
      tag: 'Pursuit',
      text: "What if a chase game had a commentator that reacts to what's happening?",
    },
    {
      id: 'deathfire',
      tag: 'DeathFire',
      text: 'What if a 2D game lived in a 3D world with real depth, and a shooter had to feel right from a stationary camera?',
    },
    {
      id: 'buddy',
      tag: 'Buddy',
      text: 'What if a fictional character was alive in the game and responded to you in real time?',
    },
  ],
  closing: 'Each one started as a question I wanted answered, and ended as something you can play.',
};

/** How I Learn: Practical learning approach paragraphs */
export const HOW_I_LEARN = [
  "I learn by building, and I keep it practical. When a project needs a skill I don't have yet, I pick it up and put it to work, like Blender for Buddy's six blendshapes or a streaming speech, LLM, and voice pipeline.",
  'I take feedback well and keep improving how I build, so what I learn ends up in the product.',
];

/**
 * Recommendations / Testimonials: Array of { quote, name, role }.
 * Empty by default. Rendered only when populated with non-placeholder entries.
 */
export const recommendations = [];
