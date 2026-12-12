/**
 * src/components/SoundProvider.jsx
 *
 * Mounted once in App. Unlocks the audio manager on first user gesture
 * and plays the `nav` sound on every route change.
 *
 * Rules:
 *   - Every real route change (StrictMode-safe) plays `nav`.
 *   - Unlocks audio manager on first pointerdown or keydown.
 *   - Select sound is currently disabled; move sound is handled on MainMenu buttons only.
 *   - Respects muted state from sound.js singleton.
 */

import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { play, unlock } from '../lib/sound';

export default function SoundProvider() {
  const location = useLocation();
  const prevPathnameRef = useRef(location.pathname);

  useEffect(() => {
    function onFirstGesture() {
      unlock();
      window.removeEventListener('pointerdown', onFirstGesture, { capture: true });
      window.removeEventListener('keydown', onFirstGesture, { capture: true });
    }
    window.addEventListener('pointerdown', onFirstGesture, { capture: true });
    window.addEventListener('keydown', onFirstGesture, { capture: true });

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture, { capture: true });
      window.removeEventListener('keydown', onFirstGesture, { capture: true });
    };
  }, []);

  /* ── Route change → nav sound (StrictMode-safe; skips initial mount) ── */
  useEffect(() => {
    if (prevPathnameRef.current === location.pathname) return;
    prevPathnameRef.current = location.pathname;
    play('nav');
  }, [location.pathname]);

  return null;
}
