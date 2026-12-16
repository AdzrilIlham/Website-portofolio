import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

export const sectionScrollPositions = new Map<string, number>();

export function getSectionScrollPosition(id: string): number | undefined {
  return sectionScrollPositions.get(id);
}

export function scrollToSection(id: string, onComplete?: () => void) {
  const el = document.getElementById(id);
  if (!el) {
    if (onComplete) onComplete();
    return;
  }

  let targetPos = 0;

  if (id !== 'about') {
    const parent = el.parentElement;
    if (parent) {
      const sections = Array.from(
        parent.querySelectorAll<HTMLElement>(':scope > [data-flow-section]'),
      );
      const idx = sections.indexOf(el);
      if (idx >= 0) {
        let offset = 0;
        for (let i = 0; i < idx; i++) {
          offset += sections[i].offsetHeight;
        }
        targetPos = Math.round(offset);
      } else {
        targetPos = Math.max(
          0,
          Math.round(el.getBoundingClientRect().top + window.scrollY),
        );
      }
    }
  }

  const distance = Math.abs(targetPos - window.scrollY);
  const duration = Math.min(0.95, Math.max(0.45, 0.4 + (distance / 5000) * 0.55));

  gsap.to(window, {
    scrollTo: { y: targetPos, autoKill: true },
    duration,
    ease: 'power2.out',
    overwrite: 'auto',
    onComplete: () => {
      if (onComplete) onComplete();
    },
  });
}
