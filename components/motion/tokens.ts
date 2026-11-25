export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const MOTION = {
  duration: {
    reveal: 0.55,
    fast: 0.3,
    hero: 0.45,
  },
  stagger: 0.07,
  viewport: { once: true, margin: '-80px' as const },
  y: 24,
  x: 32,
} as const;

export const revealHidden = { opacity: 0, y: MOTION.y };
export const revealVisible = { opacity: 1, y: 0 };