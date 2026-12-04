import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import type { Credential } from '../data/portfolio';
import { acquireBodyScrollLock, prefersReducedMotion } from '../utils/scrollLock';

interface CertificateModalProps {
  credential: Credential | null;
  onClose: () => void;
}

const EXIT_DURATION_MS = 200;

export function CertificateModal({ credential, onClose }: CertificateModalProps) {
  const [renderedCredential, setRenderedCredential] = useState<Credential | null>(credential);
  const [isVisible, setIsVisible] = useState(false);
  const [imageError, setImageError] = useState(false);

  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const raf1Ref = useRef<number | null>(null);
  const raf2Ref = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Deterministic open/close lifecycle driven strictly by the `credential` prop
  useEffect(() => {
    if (raf1Ref.current !== null) {
      window.cancelAnimationFrame(raf1Ref.current);
      raf1Ref.current = null;
    }
    if (raf2Ref.current !== null) {
      window.cancelAnimationFrame(raf2Ref.current);
      raf2Ref.current = null;
    }

    if (credential) {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      setRenderedCredential(credential);
      setImageError(false);

      raf1Ref.current = window.requestAnimationFrame(() => {
        raf1Ref.current = null;
        raf2Ref.current = window.requestAnimationFrame(() => {
          raf2Ref.current = null;
          setIsVisible(true);
        });
      });
      return;
    }

    setIsVisible(false);
    const delay = prefersReducedMotion() ? 0 : EXIT_DURATION_MS;
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
    }
    exitTimerRef.current = window.setTimeout(() => {
      exitTimerRef.current = null;
      setRenderedCredential(null);
    }, delay);
  }, [credential]);

  // Cleanup timers ONLY on component unmount
  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (raf1Ref.current !== null) window.cancelAnimationFrame(raf1Ref.current);
      if (raf2Ref.current !== null) window.cancelAnimationFrame(raf2Ref.current);
    };
  }, []);

  // Body scroll lock active while DOM is mounted (released after exit animation completes)
  const isMounted = renderedCredential !== null;
  useEffect(() => {
    if (!isMounted) return;
    const release = acquireBodyScrollLock();
    closeButtonRef.current?.focus();
    return release;
  }, [isMounted]);

  // ESC immediately notifies parent to set credential=null and trigger exit animation
  useEffect(() => {
    if (!credential) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [credential]);

  if (!renderedCredential) return null;

  const url = renderedCredential.certificateUrl;
  const isPdf = Boolean(url && url.toLowerCase().endsWith('.pdf'));

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/88 p-4 backdrop-blur-[2px] transition-opacity duration-200 ease-out motion-reduce:transition-none sm:p-6 ${
        isVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-[#222222] bg-[#111111] transition-all duration-200 ease-editorial motion-reduce:transform-none motion-reduce:transition-none ${
          isVisible
            ? 'translate-y-0 scale-100 opacity-100'
            : 'translate-y-3 scale-[0.98] opacity-0'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#222222] bg-[#0F0F0F] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
              <span>{renderedCredential.issuer}</span>
              <span aria-hidden="true">·</span>
              <span>{renderedCredential.year}</span>
            </div>
            <h2
              id="certificate-modal-title"
              className="mt-1.5 text-base font-medium leading-snug tracking-[-0.015em] text-[#F4F4F5] sm:text-lg"
            >
              {renderedCredential.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[#222222] bg-[#111111] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#A1A1AA] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] hover:text-[#F4F4F5] focus:outline-none focus-visible:border-[#3A3A3A] active:scale-[0.98]"
          >
            <span>Cerrar</span>
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Viewer Body */}
        <div className="flex flex-1 flex-col items-center justify-center overflow-auto bg-[#0D0D0D] p-4 sm:p-6">
          {!url || imageError ? (
            <div className="flex w-full max-w-md flex-col items-center rounded-sm border border-[#222222] bg-[#111111] px-6 py-10 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#222222] bg-[#0A0A0A] text-[#71717A]">
                <FileText className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <p className="mt-4 text-sm font-medium text-[#F4F4F5]">
                Documento pendiente de publicación
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                La vista previa de esta credencial se habilitará automáticamente en cuanto el
                archivo esté disponible en el servidor.
              </p>
              {url && (
                <p className="mt-4 rounded-sm border border-[#222222] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] text-[#71717A]">
                  {url}
                </p>
              )}
            </div>
          ) : isPdf ? (
            <div className="flex w-full flex-col gap-3">
              <iframe
                src={url}
                title={renderedCredential.title}
                className="h-[70vh] w-full rounded-sm border border-[#222222] bg-[#0A0A0A]"
              />
            </div>
          ) : (
            <img
              src={url}
              alt={`${renderedCredential.title} — ${renderedCredential.issuer} (${renderedCredential.year})`}
              onError={() => setImageError(true)}
              className="max-h-[75vh] w-auto max-w-full rounded-sm border border-[#222222] bg-[#0A0A0A] object-contain"
            />
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#222222] bg-[#0F0F0F] px-5 py-3 font-mono text-[11px] text-[#71717A] sm:px-6">
          <span>ESC PARA CERRAR</span>
          {url && !imageError && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 uppercase tracking-[0.05em] text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
            >
              <span>{isPdf ? 'Abrir PDF' : 'Abrir original'}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
