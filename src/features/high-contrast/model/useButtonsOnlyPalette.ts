'use client';

import { useEffect } from 'react';

/**
 * Buttons-only colour mode.
 *
 * The page never changes. Each button and CTA is tagged so the stylesheet can
 * recolour it when <html> carries .hc-buttons:
 *
 *   data-hc="fill"   cream-filled buttons  -> pale blue, white label
 *   data-hc="tint"   white buttons         -> faint blue tint, cream hairline,
 *                                             dark ink label
 *   data-hc="dot-on" numbered page circles -> only the active circle, pale blue
 *   data-hc="1..8"   slider controls       -> the palette they already had
 *
 * Tags are recomputed from the button's own normal-mode colours, so they stay
 * correct across reloads, routes and re-renders.
 */

const PALETTE_SIZE = 8;

function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function labelOf(el: Element): string {
  const aria = el.getAttribute('aria-label') ?? '';
  const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
  return `${aria}|${text}`.slice(0, 120);
}

function classNameOf(el: Element): string {
  return typeof el.className === 'string' ? el.className : '';
}

function parseColor(value: string): [number, number, number, number] | null {
  const match = value.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1]
    .split(/[,/\s]+/)
    .filter(Boolean)
    .map(Number);
  if (parts.length < 3 || parts.some((n) => Number.isNaN(n))) return null;
  return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
}

function luminance([r, g, b]: number[]): number {
  const channel = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function isSliderControl(el: HTMLElement, cls: string): boolean {
  if (cls.includes('babado-btn-dot')) return true;
  if (cls.includes('babado-btn-outlined') && cls.includes('babado-btn-surface-dark')) return true;
  const aria = el.getAttribute('aria-label') ?? '';
  return /الصفحة|العمل |السابق|التالي|البطاقة|الشريحة/.test(aria);
}

function numberedCircleState(el: HTMLElement): 'on' | 'off' | null {
  const aria = el.getAttribute('aria-label') ?? '';
  const text = (el.textContent ?? '').replace(/\s+/g, '').trim();
  if (!/الصفحة/.test(aria) || !/^\d+$/.test(text)) return null;
  const current = el.getAttribute('aria-current');
  return current === 'page' || current === 'true' ? 'on' : 'off';
}

function classify(el: HTMLElement): string | null {
  const cls = classNameOf(el);

  const numbered = numberedCircleState(el);
  if (numbered) return numbered === 'on' ? 'dot-on' : null;

  if (isSliderControl(el, cls)) {
    return String((hashString(labelOf(el)) % PALETTE_SIZE) + 1);
  }

  // Icon-only header buttons: the glyph takes the blue, never the fill.
  if (el.tagName === 'BUTTON' && el.closest('header') && !(el.textContent ?? '').trim()) {
    return 'glyph';
  }

  // Glow buttons carry their colour on the inner core.
  const core = (cls.includes('babado-glow-shell')
    ? el.querySelector('.babado-glow-core')
    : null) as HTMLElement | null;
  const styled = core ?? el;
  const cs = window.getComputedStyle(styled);

  const hasGradient = cs.backgroundImage && cs.backgroundImage !== 'none';
  if (hasGradient) return 'fill';

  const rgb = parseColor(cs.backgroundColor);
  if (!rgb) return 'fill';

  const [, , , alpha] = rgb;
  if (alpha < 0.5) return 'tint';

  const light = luminance(rgb);
  if (light >= 0.9) return 'tint';
  if (light <= 0.28) return String((hashString(labelOf(el)) % PALETTE_SIZE) + 1);
  return 'fill';
}

function isEligible(el: HTMLElement): boolean {
  if (el.closest('[data-hc-skip]')) return false;
  if (el.classList.contains('hc-toggle')) return false;
  if (el.closest('footer')) return false;
  if (el.getAttribute('aria-hidden') === 'true') return false;
  if (el.querySelector('img, picture, video, canvas')) return false;

  const cls = classNameOf(el);

  // Invisible full-bleed hit areas (modal backdrops, sheet scrims).
  if (cls.includes('inset-0') && cls.includes('absolute')) return false;

  if (el.tagName === 'BUTTON') {
    // Top navigation items read as links, not buttons.
    if (el.closest('nav[aria-label="التصفح الرئيسي"]')) return false;
    return true;
  }

  if (el.tagName === 'A') {
    if (/babado-(glow-shell|btn-filled|btn-outlined)/.test(cls)) return true;
    if (cls.includes('sr-only')) return false;
    // Icon-only links (social tiles, logo) are not buttons.
    if (!(el.textContent ?? '').trim()) return false;
    if (!/rounded/.test(cls)) return false;
    return /bg-gradient|bg-white|bg-\[#/.test(cls);
  }

  return false;
}

function tagButtons(root: ParentNode) {
  const html = document.documentElement;
  const wasOn = html.classList.contains('hc-buttons');
  // Measure every button in its normal colours, never in the recoloured state.
  if (wasOn) html.classList.remove('hc-buttons');

  try {
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('button, a'));
    nodes.forEach((el) => {
      if (!isEligible(el)) {
        el.removeAttribute('data-hc');
        return;
      }
      const tag = classify(el);
      if (tag) el.setAttribute('data-hc', tag);
      else el.removeAttribute('data-hc');
    });
  } finally {
    if (wasOn) html.classList.add('hc-buttons');
  }
}

export function useButtonsOnlyPalette() {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    let frame = 0;

    const run = () => {
      frame = 0;
      tagButtons(document.body);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(run);
    };

    run();

    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('resize', schedule);
    window.addEventListener('popstate', schedule);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('popstate', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
