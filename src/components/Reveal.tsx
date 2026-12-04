import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  rootRef?: RefObject<HTMLElement | null>;
  compact?: boolean;
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  rootRef,
  compact = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return;
    }

    const rootElement = rootRef?.current ?? null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        root: rootElement,
        threshold: 0.06,
        rootMargin: compact ? '0px 0px -16px 0px' : '0px 0px -32px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootRef, compact]);

  const hiddenOffset = compact ? 'translate-y-2' : 'translate-y-3';
  const durationClass = compact ? 'duration-300' : 'duration-500';

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-all ${durationClass} ease-out motion-reduce:transform-none motion-reduce:transition-none ${
        isVisible ? 'translate-y-0 opacity-100' : `${hiddenOffset} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}
