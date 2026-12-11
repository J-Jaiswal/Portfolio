/**
 * src/data/skills.js
 *
 * Skill data for the Toolkit page.
 * Groups: Game dev, AI integration, Backend, Tools.
 *
 * Each skill item:
 *   name        {string}
 *   usedIn      {string[]} Array of project IDs ('buddy', 'deathfire', 'pursuit')
 *   description {string}   One line summary of usage
 */

export const SKILL_GROUPS = [
  {
    id: 'game-dev',
    name: 'Game dev',
    skills: [
      { name: 'Unity (URP)', usedIn: ['buddy', 'deathfire', 'pursuit'], description: 'Gameplay, UI, and animation systems across three shipped games.' },
      { name: 'C#', usedIn: ['buddy', 'deathfire', 'pursuit'], description: 'Gameplay systems, AI, and event-driven architecture in Unity.' },
      { name: 'Enemy AI', usedIn: ['pursuit', 'deathfire'], description: 'A 5-state FSM missile pursuer in Pursuit and strategy-pattern enemies (ZigZag, Circle, Static, Elite) in DeathFire.' },
      { name: 'State Machines', usedIn: ['pursuit'], description: '5-state event-driven missile AI in Pursuit.' },
      { name: 'ScriptableObjects', usedIn: ['buddy', 'pursuit', 'deathfire'], description: 'Data-driven tuning for physics, difficulty, enemy behavior, and Buddy characters.' },
      { name: 'Event-Driven Design', usedIn: ['buddy', 'deathfire', 'pursuit'], description: 'A decoupled event bus in DeathFire and event-based architecture in Buddy and Pursuit.' },
      { name: 'Object Pooling', usedIn: ['deathfire'], description: "Pooled spawning for DeathFire's 11 waves." },
      { name: 'Animator/Animation Systems', usedIn: ['buddy'], description: '15 context-aware gestures synced to audio playback in Buddy.' },
    ],
  },
  {
    id: 'ai-integration',
    name: 'AI integration',
    skills: [
      { name: 'LLM APIs (Groq)', usedIn: ['buddy', 'pursuit'], description: 'Chat replies in Buddy and generated commentary with priority-queued playback in Pursuit.' },
      { name: 'TTS (Deepgram)', usedIn: ['buddy', 'pursuit'], description: 'Parallel TTS generation for voice replies and commentary, with first audio in 1-2 seconds in Buddy.' },
      { name: 'STT (Groq Whisper)', usedIn: ['buddy'], description: "Speech input for Buddy's voice chat." },
      { name: 'SSE Streaming', usedIn: ['buddy'], description: 'Low-latency streamed replies in Buddy.' },
      { name: 'uLipSync', usedIn: ['buddy'], description: 'Real-time lip-sync driven by custom blendshapes in Buddy.' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    skills: [
      { name: 'Node.js', usedIn: ['buddy'], description: "Runtime for Buddy's backend server." },
      { name: 'Express.js', usedIn: ['buddy'], description: "API server for Buddy's chat and streaming pipeline." },
      { name: 'MongoDB', usedIn: ['buddy'], description: 'Chat memory storage for Buddy.' },
      { name: 'JavaScript', usedIn: ['buddy'], description: 'Backend logic and browser-based simulations.' },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    skills: [
      { name: 'Blender', usedIn: ['buddy'], description: "Created 6 blendshapes for Buddy's lip-sync and expressions." },
      { name: 'Git', usedIn: [], description: 'Version control across all projects.' },
      { name: 'GitHub', usedIn: [], description: 'Source hosting for all project repositories.' },
      { name: 'Vercel', usedIn: [], description: 'Web application deployment, including this portfolio.' },
    ],
  },
];

export default SKILL_GROUPS;
