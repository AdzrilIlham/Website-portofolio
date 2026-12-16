'use client';

import React, { useEffect, useRef } from 'react';

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(' ');
}

export interface FlowSectionProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  'aria-label'?: string;
  id?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  className,
  style = {},
  children,
  'aria-label': ariaLabel,
  id,
}) => {
  const isFirstSection = id === 'about';

  return (
    <section
      id={id}
      data-flow-section
      aria-label={ariaLabel}
      className={cx('relative min-h-screen w-full overflow-x-clip', className)}
    >
      <div
        data-flow-inner
        className={cx(
          'flow-art-container relative flex min-h-screen w-full flex-col justify-between overflow-x-clip pb-24 sm:pb-0',
          !isFirstSection &&
            'rounded-t-[2rem] sm:rounded-t-[2.75rem] md:rounded-t-[3.5rem] shadow-[0_-14px_40px_rgba(7,26,64,0.16)]',
        )}
        style={style}
      >
        {children}
      </div>
    </section>
  );
};

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

export const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  'aria-label': ariaLabel = 'Story scroll',
}) => {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateStickyOffsets = () => {
      const sections = Array.from(
        main.querySelectorAll<HTMLElement>(':scope > [data-flow-section]'),
      );
      const vh = window.innerHeight;
      const reduced = mq.matches;

      sections.forEach((section, i) => {
        section.style.zIndex = String(i + 1);
        const isLast = i === sections.length - 1;

        if (reduced || isLast) {
          section.style.position = 'relative';
          section.style.top = '';
          return;
        }

        // Native GPU sticky: short sections stick at top: 0;
        // tall sections scroll naturally until their bottom hits viewport bottom,
        // then stick while the next rounded-top section slides smoothly over them!
        const stickyTop = Math.min(0, Math.round(vh - section.offsetHeight));
        section.style.position = 'sticky';
        section.style.top = `${stickyTop}px`;
      });
    };

    updateStickyOffsets();

    const ro = new ResizeObserver(updateStickyOffsets);
    const sections = main.querySelectorAll<HTMLElement>(':scope > [data-flow-section]');
    sections.forEach((s) => ro.observe(s));

    window.addEventListener('resize', updateStickyOffsets, { passive: true });
    mq.addEventListener('change', updateStickyOffsets);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateStickyOffsets);
      mq.removeEventListener('change', updateStickyOffsets);
    };
  }, [children]);

  return (
    <main
      ref={mainRef}
      aria-label={ariaLabel}
      className={cx('relative w-full overflow-x-clip', className)}
    >
      {children}
    </main>
  );
};

export default FlowArt;
