'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, X } from 'lucide-react';
import type { WorkExample } from '@/widgets/works-gallery/model/worksData';

const VERB_SUFFIX = 'نا';
const STOP_WORDS = new Set(['على', 'في', 'من', 'إلى', 'و', 'مع', 'عن', 'بـ']);

/** Chips are read straight out of her own summary line, never invented. */
function chipsFromSummary(summary: string): string[] {
  const clauses = summary
    .split('،')
    .map((part) => part.trim())
    .filter(Boolean);

  const chips: string[] = [];
  for (const clause of clauses) {
    let text = clause.replace(/^و/, '').trim();
    const [first, ...rest] = text.split(/\s+/);
    if (first && first.endsWith(VERB_SUFFIX) && rest.length) text = rest.join(' ');
    // keep the first object of the clause, so "الشعار والمواد الدعائية" gives "الشعار"
    text = text.split(/\s+و/)[0].trim();
    let words = text.split(/\s+/).filter(Boolean);
    while (words.length > 1 && STOP_WORDS.has(words[words.length - 1])) words = words.slice(0, -1);
    if (words.length > 4) words = words.slice(0, 4);
    const chip = words.join(' ').trim();
    if (chip.length >= 3 && !chips.includes(chip)) chips.push(chip);
    if (chips.length === 3) break;
  }
  return chips;
}

export const WorkModal: React.FC<{ work: WorkExample | null; onClose: () => void }> = ({ work, onClose }) => {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (work && mounted) closeRef.current?.focus();
  }, [work, mounted]);

  useEffect(() => {
    if (!work) return;
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, [work]);

  useEffect(() => {
    if (!work) {
      setShown(false);
      return;
    }
    const scrollY = window.scrollY;
    const { style: bodyStyle } = document.body;
    const { style: htmlStyle } = document.documentElement;
    const prevBodyOverflow = bodyStyle.overflow;
    const prevHtmlOverflow = htmlStyle.overflow;
    bodyStyle.overflow = 'hidden';
    htmlStyle.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      bodyStyle.overflow = prevBodyOverflow;
      htmlStyle.overflow = prevHtmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [work, onClose]);

  const handleCta = useCallback(() => {
    if (!work) return;
    const id = work.id;
    onClose();
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('babbadoo:goto-work', { detail: id }));
    }, 120);
  }, [work, onClose]);

  if (!work) return null;

  const chips = chipsFromSummary(work.summary);

  const dialog = (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8 lg:p-12"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      data-hc-skip="true"
    >
      <button
        type="button"
        aria-label="إغلاق"
        onClick={onClose}
        className={`absolute inset-0 cursor-default bg-[rgba(43,33,24,0.72)] transition-opacity duration-200 ease-out motion-reduce:transition-none ${
          shown ? 'opacity-100' : 'opacity-0'
        }`}
        tabIndex={-1}
      />

      <div
        ref={panelRef}
        className={`relative w-full max-w-[340px] overflow-hidden rounded-[20px] border border-[#E3D3AC] bg-[#FFFBF2] p-3 text-start shadow-[0_30px_70px_-30px_rgba(30,24,18,0.65)] transition-all duration-200 ease-out motion-reduce:transition-none sm:max-h-[calc(100dvh-4rem)] sm:max-w-[420px] sm:overflow-y-auto ${
          shown ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-[0.97] opacity-0'
        }`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute left-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E3D3AC] bg-[#FFFBF2]/95 text-[#1E1B1A] transition-colors hover:border-[#B57A34] hover:text-[#8A5A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="overflow-hidden rounded-[14px] bg-[#F6F0E1]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={work.photos[0].src}
            alt={work.photos[0].alt}
            className="mx-auto h-auto w-full object-contain sm:max-h-[54vh] sm:w-auto"
            draggable={false}
          />
        </div>

        <div className="px-1 pb-1 pt-3">
          <h3 id="work-modal-title" className="text-[17px] font-extrabold leading-snug text-[#1E1B1A] sm:text-[18px]">
            {work.name}
          </h3>

          {chips.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-[#DCC08A] px-2 py-[3px] text-[10.5px] font-semibold text-[#8A5A1F]"
                >
                  {chip}
                </li>
              ))}
            </ul>
          )}

          <p className="mt-2.5 text-[12.5px] leading-[1.75] text-[#5A514D] font-medium">{work.summary}</p>

          {work.place && (
            <p className="mt-1.5 flex items-start gap-1 text-[11.5px] leading-[1.7] text-[#8A7A6A]">
              <MapPin className="mt-[3px] h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{work.place}</span>
            </p>
          )}

          <button
            type="button"
            onClick={handleCta}
            className="work-modal-cta mt-3.5 inline-flex w-full items-center justify-center rounded-full bg-[#B57A34] px-4 py-2.5 text-[13.5px] font-bold text-white transition-colors hover:bg-[#9A6528] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B57A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF2]"
          >
            شوف النشاط
          </button>
        </div>
      </div>
    </div>
  );

  if (!mounted) return null;
  return createPortal(dialog, document.body);
};
