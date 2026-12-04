import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Lock,
  Maximize2,
  X,
} from 'lucide-react';
import type { Project, ProjectScreenshot } from '../data/projects';
import { acquireBodyScrollLock, prefersReducedMotion } from '../utils/scrollLock';
import { ProjectDiagram } from './diagrams/ProjectDiagrams';
import { Reveal } from './Reveal';

interface CaseStudyModalProps {
  project: Project | null;
  allProjects: Project[];
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

const EXIT_DURATION_MS = 200;
const CASE_SWITCH_FADE_MS = 150;

export function CaseStudyModal({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const [renderedProject, setRenderedProject] = useState<Project | null>(project);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSwitchingCase, setIsSwitchingCase] = useState(false);
  const [failedScreenshots, setFailedScreenshots] = useState<Record<string, boolean>>({});

  // Lightbox active index (source of truth) + deferred rendered snapshot for exit animation
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [renderedLightbox, setRenderedLightbox] = useState<{
    shot: ProjectScreenshot;
    index: number;
    total: number;
  } | null>(null);
  const [isLightboxVisible, setIsLightboxVisible] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const modalExitTimerRef = useRef<number | null>(null);
  const modalRaf1Ref = useRef<number | null>(null);
  const modalRaf2Ref = useRef<number | null>(null);

  const lightboxExitTimerRef = useRef<number | null>(null);
  const lightboxRaf1Ref = useRef<number | null>(null);
  const lightboxRaf2Ref = useRef<number | null>(null);

  const switchTimerRef = useRef<number | null>(null);
  const prevProjectIdRef = useRef<string | null>(project?.id ?? null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // 1. Deterministic modal open/close lifecycle driven strictly by the `project` prop
  useEffect(() => {
    if (modalRaf1Ref.current !== null) {
      window.cancelAnimationFrame(modalRaf1Ref.current);
      modalRaf1Ref.current = null;
    }
    if (modalRaf2Ref.current !== null) {
      window.cancelAnimationFrame(modalRaf2Ref.current);
      modalRaf2Ref.current = null;
    }

    if (project) {
      if (modalExitTimerRef.current !== null) {
        window.clearTimeout(modalExitTimerRef.current);
        modalExitTimerRef.current = null;
      }

      const switchedProject =
        prevProjectIdRef.current !== null && prevProjectIdRef.current !== project.id;
      prevProjectIdRef.current = project.id;

      setRenderedProject(project);
      if (switchedProject) {
        setFailedScreenshots({});
        setLightboxIndex(null);
        setIsScrolled(false);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = 'scaleX(0)';
        }
      }

      modalRaf1Ref.current = window.requestAnimationFrame(() => {
        modalRaf1Ref.current = null;
        modalRaf2Ref.current = window.requestAnimationFrame(() => {
          modalRaf2Ref.current = null;
          setIsModalVisible(true);
        });
      });
      return;
    }

    // Parent set `project` to null: animate out, then unmount renderedProject
    prevProjectIdRef.current = null;
    setIsModalVisible(false);
    setLightboxIndex(null);

    const delay = prefersReducedMotion() ? 0 : EXIT_DURATION_MS;
    if (modalExitTimerRef.current !== null) {
      window.clearTimeout(modalExitTimerRef.current);
    }
    modalExitTimerRef.current = window.setTimeout(() => {
      modalExitTimerRef.current = null;
      setRenderedProject(null);
      setIsSwitchingCase(false);
    }, delay);
  }, [project]);

  const visibleScreenshots: ProjectScreenshot[] = renderedProject
    ? (renderedProject.screenshots ?? []).filter((shot) => !failedScreenshots[shot.src])
    : [];

  const activeLightboxShot =
    lightboxIndex !== null && lightboxIndex < visibleScreenshots.length
      ? visibleScreenshots[lightboxIndex]
      : null;

  // 2. Deterministic Lightbox open/close lifecycle driven strictly by `lightboxIndex` & `activeLightboxShot`
  useEffect(() => {
    if (lightboxRaf1Ref.current !== null) {
      window.cancelAnimationFrame(lightboxRaf1Ref.current);
      lightboxRaf1Ref.current = null;
    }
    if (lightboxRaf2Ref.current !== null) {
      window.cancelAnimationFrame(lightboxRaf2Ref.current);
      lightboxRaf2Ref.current = null;
    }

    if (activeLightboxShot && lightboxIndex !== null) {
      if (lightboxExitTimerRef.current !== null) {
        window.clearTimeout(lightboxExitTimerRef.current);
        lightboxExitTimerRef.current = null;
      }

      setRenderedLightbox({
        shot: activeLightboxShot,
        index: lightboxIndex,
        total: visibleScreenshots.length,
      });

      lightboxRaf1Ref.current = window.requestAnimationFrame(() => {
        lightboxRaf1Ref.current = null;
        lightboxRaf2Ref.current = window.requestAnimationFrame(() => {
          lightboxRaf2Ref.current = null;
          setIsLightboxVisible(true);
        });
      });
      return;
    }

    setIsLightboxVisible(false);
    const delay = prefersReducedMotion() ? 0 : EXIT_DURATION_MS;
    if (lightboxExitTimerRef.current !== null) {
      window.clearTimeout(lightboxExitTimerRef.current);
    }
    lightboxExitTimerRef.current = window.setTimeout(() => {
      lightboxExitTimerRef.current = null;
      setRenderedLightbox(null);
    }, delay);
  }, [lightboxIndex, activeLightboxShot, visibleScreenshots.length]);

  // Cleanup all timers/frames ONLY on component unmount
  useEffect(() => {
    return () => {
      if (modalExitTimerRef.current !== null) window.clearTimeout(modalExitTimerRef.current);
      if (modalRaf1Ref.current !== null) window.cancelAnimationFrame(modalRaf1Ref.current);
      if (modalRaf2Ref.current !== null) window.cancelAnimationFrame(modalRaf2Ref.current);
      if (lightboxExitTimerRef.current !== null) window.clearTimeout(lightboxExitTimerRef.current);
      if (lightboxRaf1Ref.current !== null) window.cancelAnimationFrame(lightboxRaf1Ref.current);
      if (lightboxRaf2Ref.current !== null) window.cancelAnimationFrame(lightboxRaf2Ref.current);
      if (switchTimerRef.current !== null) window.clearTimeout(switchTimerRef.current);
    };
  }, []);

  // Body scroll lock while modal DOM is mounted (released after exit animation completes)
  const isModalMounted = renderedProject !== null;
  useEffect(() => {
    if (!isModalMounted) return;
    const release = acquireBodyScrollLock();
    closeButtonRef.current?.focus();
    return release;
  }, [isModalMounted]);

  // Internal modal scroll tracking (sticky header border >12px + 1px reading progress bar at 60fps)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !renderedProject) return;

    let rafId: number | null = null;

    const updateScrollState = () => {
      rafId = null;
      const top = container.scrollTop;
      const scrollable = container.scrollHeight - container.clientHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, top / scrollable)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      setIsScrolled(top > 12);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    container.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      container.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [renderedProject]);

  const stepLightbox = useCallback(
    (delta: number) => {
      if (visibleScreenshots.length <= 1) return;
      setLightboxIndex((current) => {
        if (current === null) return null;
        return (current + delta + visibleScreenshots.length) % visibleScreenshots.length;
      });
    },
    [visibleScreenshots.length]
  );

  // Keyboard handling: ESC closes Lightbox first, then main modal; ← / → step screenshots
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onCloseRef.current();
        }
        return;
      }

      if (lightboxIndex !== null) {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          stepLightbox(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          stepLightbox(1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, lightboxIndex, stepLightbox]);

  const handleNavigateCase = useCallback(
    (target: Project) => {
      if (!renderedProject || target.id === renderedProject.id) return;

      scrollContainerRef.current?.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });

      if (prefersReducedMotion()) {
        onSelectProject(target);
        return;
      }

      setIsSwitchingCase(true);
      if (switchTimerRef.current !== null) {
        window.clearTimeout(switchTimerRef.current);
      }
      switchTimerRef.current = window.setTimeout(() => {
        switchTimerRef.current = null;
        onSelectProject(target);
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0;
        }
        window.requestAnimationFrame(() => {
          setIsSwitchingCase(false);
        });
      }, CASE_SWITCH_FADE_MS);
    },
    [renderedProject, onSelectProject]
  );

  if (!renderedProject) return null;

  const currentIdx = allProjects.findIndex((item) => item.id === renderedProject.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  const handleImageError = (src: string) => {
    setFailedScreenshots((prev) => ({ ...prev, [src]: true }));
    if (activeLightboxShot?.src === src) {
      setLightboxIndex(null);
    }
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/85 p-0 backdrop-blur-[2px] transition-opacity duration-200 ease-out motion-reduce:transition-none sm:p-6 ${
          isModalVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          className={`flex h-full w-full max-w-4xl flex-col overflow-hidden border-[#222222] bg-[#111111] transition-all duration-200 ease-editorial motion-reduce:transform-none motion-reduce:transition-none sm:max-h-[92vh] sm:rounded-sm sm:border ${
            isModalVisible
              ? 'translate-y-0 scale-100 opacity-100'
              : 'translate-y-3 scale-[0.98] opacity-0'
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          {/* Scrollable Editorial Container (owns sticky header + internal reading progress) */}
          <div ref={scrollContainerRef} className="relative flex-1 overflow-y-auto">
            {/* Sticky Internal Header */}
            <div
              className={`sticky top-0 z-20 flex items-center justify-between gap-3 bg-[#111111]/90 px-5 py-3.5 backdrop-blur-md transition-colors duration-200 sm:px-8 ${
                isScrolled ? 'border-b border-[#222222]' : 'border-b border-transparent'
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="group inline-flex shrink-0 items-center gap-1.5 text-xs text-[#A1A1AA] transition-all duration-150 hover:text-[#F4F4F5] focus:outline-none focus-visible:text-[#FFFFFF] active:scale-[0.98]"
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                    strokeWidth={1.5}
                  />
                  <span className="font-mono uppercase tracking-[0.06em]">Volver</span>
                </button>

                <span aria-hidden="true" className="hidden text-[#3A3A3A] sm:inline">
                  /
                </span>

                <span
                  className={`hidden truncate text-xs font-medium text-[#F4F4F5] transition-opacity duration-200 sm:inline ${
                    isScrolled ? 'opacity-100' : 'opacity-70'
                  }`}
                >
                  {renderedProject.shortTitle}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar caso de estudio"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[#222222] bg-[#111111] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-[#A1A1AA] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] hover:text-[#F4F4F5] focus:outline-none focus-visible:border-[#3A3A3A] active:scale-[0.98]"
              >
                <span>Cerrar</span>
                <span className="hidden text-[#71717A] sm:inline">(ESC)</span>
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>

              {/* 1px Internal Reading Progress Bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
              >
                <div
                  ref={progressBarRef}
                  style={{ transform: 'scaleX(0)' }}
                  className="h-full w-full origin-left bg-white/60 will-change-transform"
                />
              </div>
            </div>

            {/* Modal Content Wrapper (smooth 150ms fade when switching cases) */}
            <div
              className={`px-5 pb-8 pt-6 transition-opacity duration-150 ease-out motion-reduce:transition-none sm:px-8 sm:pb-10 sm:pt-7 ${
                isSwitchingCase ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {/* Header Block (always immediately visible on open) */}
              <header className="border-b border-[#222222] pb-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                  <span className="text-[#A1A1AA]">{renderedProject.company}</span>
                  <span aria-hidden="true">·</span>
                  <span>{renderedProject.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{renderedProject.year}</span>
                </div>

                <h2
                  id="case-study-title"
                  className="mt-4 text-2xl font-medium leading-[1.15] tracking-[-0.03em] text-[#F4F4F5] sm:text-3xl"
                >
                  {renderedProject.title}
                </h2>

                <p className="mt-4 max-w-3xl text-sm leading-[1.65] text-[#A1A1AA] sm:text-base">
                  {renderedProject.impactHeadline}
                </p>

                {/* Key Metrics Strip */}
                <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-[#222222] pt-6 sm:grid-cols-3">
                  {renderedProject.keyMetrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-1">
                      <dd className="tabular-nums-clean font-mono text-xl font-medium text-[#F4F4F5]">
                        {metric.value}
                      </dd>
                      <dt className="text-xs text-[#71717A]">{metric.label}</dt>
                    </div>
                  ))}
                </dl>
              </header>

              {/* 01. Contexto y Problema Operativo (immediately visible above the fold) */}
              <section className="border-b border-[#222222] py-8">
                <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
                  01 / CONTEXTO Y PROBLEMA OPERATIVO
                </h3>
                <p className="mt-4 max-w-3xl text-sm leading-[1.75] text-[#F4F4F5] sm:text-[15px]">
                  {renderedProject.problem}
                </p>
              </section>

              {/* 02. Decisiones de Producto, UX e Ingeniería */}
              <Reveal key={`${renderedProject.id}-decisions`} rootRef={scrollContainerRef} compact>
                <section className="border-b border-[#222222] py-8">
                  <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
                    02 / DECISIONES DE PRODUCTO, UX E INGENIERÍA
                  </h3>

                  <div className="mt-6 flex flex-col gap-4">
                    {renderedProject.decisions.map((decision, idx) => (
                      <div
                        key={decision.title}
                        className="rounded-sm border border-[#222222] bg-[#0D0D0D] p-5 sm:p-6"
                      >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                          <h4 className="text-base font-medium tracking-[-0.015em] text-[#F4F4F5]">
                            <span className="mr-2 font-mono text-xs text-[#71717A]">
                              0{idx + 1}
                            </span>
                            {decision.title}
                          </h4>
                        </div>
                        <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-[#71717A]">
                          Criterio UX / Ingeniería: {decision.rationale}
                        </p>
                        <p className="mt-3 text-sm leading-[1.7] text-[#A1A1AA]">
                          {decision.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>

              {/* 03. Diagrama de Arquitectura / Flujo Técnico + Interfaz en producción */}
              <Reveal
                key={`${renderedProject.id}-architecture`}
                rootRef={scrollContainerRef}
                compact
              >
                <section className="border-b border-[#222222] py-8">
                  <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
                    03 / ARQUITECTURA Y FLUJO TÉCNICO
                  </h3>

                  <div className="mt-5 overflow-x-auto rounded-sm border border-[#222222] bg-[#0D0D0D] p-3 sm:p-4">
                    <div className="min-w-[640px]">
                      <ProjectDiagram projectId={renderedProject.id} variant="detailed" />
                    </div>
                  </div>

                  <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#71717A]">
                    {renderedProject.architectureCaption}
                  </p>

                  {/* Interfaz en producción (oculta automáticamente imágenes inexistentes) */}
                  {visibleScreenshots.length > 0 && (
                    <Reveal
                      key={`${renderedProject.id}-screenshots`}
                      rootRef={scrollContainerRef}
                      compact
                    >
                      <div className="mt-8 border-t border-[#222222] pt-7">
                        <div className="mb-4 flex items-center justify-between gap-2">
                          <h4 className="font-mono text-xs uppercase tracking-[0.08em] text-[#A1A1AA]">
                            Interfaz en producción
                          </h4>
                          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#71717A]">
                            Clic para ampliar
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          {visibleScreenshots.map((shot, idx) => (
                            <figure
                              key={shot.src}
                              className="group flex flex-col overflow-hidden rounded-sm border border-[#222222] bg-[#111111] transition-colors duration-150 hover:border-[#3A3A3A]"
                            >
                              <button
                                type="button"
                                onClick={() => setLightboxIndex(idx)}
                                aria-label={`Ampliar captura: ${shot.caption}`}
                                className="relative block w-full overflow-hidden bg-[#0D0D0D] text-left transition-transform duration-150 focus:outline-none active:scale-[0.99]"
                              >
                                {shot.isMobile ? (
                                  <div className="flex items-center justify-center bg-[#0D0D0D] px-4 py-5">
                                    <img
                                      src={shot.src}
                                      alt={shot.caption}
                                      loading="lazy"
                                      onError={() => handleImageError(shot.src)}
                                      className="mx-auto max-h-80 w-auto max-w-full rounded-sm object-contain transition-opacity duration-150 group-hover:opacity-95"
                                    />
                                  </div>
                                ) : (
                                  <img
                                    src={shot.src}
                                    alt={shot.caption}
                                    loading="lazy"
                                    onError={() => handleImageError(shot.src)}
                                    className="aspect-video w-full object-cover object-top transition-opacity duration-150 group-hover:opacity-95"
                                  />
                                )}

                                <span
                                  aria-hidden="true"
                                  className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[#222222] bg-[#0A0A0A]/85 text-[#A1A1AA] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                                >
                                  <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                                </span>
                              </button>

                              <figcaption className="border-t border-[#222222] px-3.5 py-2.5 text-xs leading-relaxed text-[#A1A1AA]">
                                {shot.caption}
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      </div>
                    </Reveal>
                  )}
                </section>
              </Reveal>

              {/* 04. Resultados Medibles y Stack Completo */}
              <Reveal key={`${renderedProject.id}-outcomes`} rootRef={scrollContainerRef} compact>
                <section className="border-b border-[#222222] py-8">
                  <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
                    04 / RESULTADOS MEDIBLES Y STACK COMPLETO
                  </h3>

                  <ul className="mt-5 space-y-3">
                    {renderedProject.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-3 text-sm leading-[1.65] text-[#F4F4F5]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#71717A]"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 border-t border-[#222222] pt-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                      Stack utilizado
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {renderedProject.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-sm border border-[#222222] bg-[#0A0A0A] px-2.5 py-1 font-mono text-xs text-[#F4F4F5]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </Reveal>

              {/* Confidentiality Footnote + Anterior / Siguiente Case Navigation */}
              <footer className="pt-7">
                <div className="flex items-start gap-2.5 rounded-sm border border-[#222222] bg-[#0D0D0D] px-4 py-3 text-xs leading-relaxed text-[#71717A]">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#71717A]" strokeWidth={1.5} />
                  <p>{renderedProject.confidentialityNote}</p>
                </div>

                {allProjects.length > 1 && (
                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#222222] pt-6 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => handleNavigateCase(prevProject)}
                      className="group flex flex-col items-start gap-1 rounded-sm border border-[#222222] bg-[#0D0D0D] px-4 py-3 text-left transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#71717A]">
                        <ArrowLeft
                          className="h-3 w-3 transition-transform duration-150 group-hover:-translate-x-0.5"
                          strokeWidth={1.5}
                        />
                        <span>Anterior</span>
                      </span>
                      <span className="text-sm font-medium text-[#F4F4F5]">
                        {prevProject.index} · {prevProject.shortTitle}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleNavigateCase(nextProject)}
                      className="group flex flex-col items-end gap-1 rounded-sm border border-[#222222] bg-[#0D0D0D] px-4 py-3 text-right transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98]"
                    >
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#71717A]">
                        <span>Siguiente</span>
                        <ArrowRight
                          className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </span>
                      <span className="text-sm font-medium text-[#F4F4F5]">
                        {nextProject.index} · {nextProject.shortTitle}
                      </span>
                    </button>
                  </div>
                )}
              </footer>
            </div>
          </div>
        </div>
      </div>

      {/* Screenshot Lightbox with Deterministic Deferred Unmount + Arrow Navigation */}
      {renderedLightbox && (
        <div
          className={`fixed inset-0 z-[60] flex items-center justify-center bg-[#0A0A0A]/90 p-4 backdrop-blur-[2px] transition-opacity duration-200 ease-out motion-reduce:transition-none sm:p-6 ${
            isLightboxVisible ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={renderedLightbox.shot.caption}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightboxIndex(null);
            }
          }}
        >
          <div
            className={`flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#222222] bg-[#111111] transition-all duration-200 ease-editorial motion-reduce:transform-none motion-reduce:transition-none ${
              isLightboxVisible
                ? 'translate-y-0 scale-100 opacity-100'
                : 'translate-y-3 scale-[0.98] opacity-0'
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#222222] bg-[#0F0F0F] px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                <span className="truncate">{renderedProject.shortTitle}</span>
                {renderedLightbox.total > 1 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="shrink-0 text-[#A1A1AA]">
                      {renderedLightbox.index + 1} / {renderedLightbox.total}
                    </span>
                  </>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {renderedLightbox.total > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      aria-label="Captura anterior"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[#222222] bg-[#111111] text-[#A1A1AA] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] hover:text-[#F4F4F5] active:scale-[0.98]"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      aria-label="Captura siguiente"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-[#222222] bg-[#111111] text-[#A1A1AA] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] hover:text-[#F4F4F5] active:scale-[0.98]"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[#222222] bg-[#111111] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.05em] text-[#A1A1AA] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] hover:text-[#F4F4F5] active:scale-[0.98]"
                >
                  <span>Cerrar</span>
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#0D0D0D] p-4 sm:p-6">
              <img
                src={renderedLightbox.shot.src}
                alt={renderedLightbox.shot.caption}
                className="max-h-[76vh] w-auto max-w-full rounded-sm border border-[#222222] object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#222222] bg-[#0F0F0F] px-4 py-3 text-xs leading-relaxed text-[#A1A1AA] sm:px-6">
              <span>{renderedLightbox.shot.caption}</span>
              {renderedLightbox.total > 1 && (
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.06em] text-[#71717A] sm:inline">
                  ← / → PARA NAVEGAR · ESC PARA CERRAR
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
