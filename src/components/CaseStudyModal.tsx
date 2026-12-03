import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Lock, X } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectDiagram } from './diagrams/ProjectDiagrams';

interface CaseStudyModalProps {
  project: Project | null;
  allProjects: Project[];
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function CaseStudyModal({
  project,
  allProjects,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  useEffect(() => {
    if (project && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((item) => item.id === project.id);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/85 p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-4xl flex-col overflow-hidden border-[#222222] bg-[#111111] sm:max-h-[92vh] sm:rounded-sm sm:border"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between border-b border-[#222222] bg-[#0F0F0F] px-5 py-3.5 sm:px-8">
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="group inline-flex items-center gap-2 text-xs text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5] focus:outline-none focus-visible:text-[#FFFFFF]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
              strokeWidth={1.5}
            />
            <span className="font-mono uppercase tracking-[0.06em]">Volver a proyectos</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[11px] text-[#71717A] sm:inline">
              CASO {project.index} / 0{allProjects.length} · ESC PARA CERRAR
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar caso de estudio"
              className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#222222] bg-[#111111] text-[#A1A1AA] transition-colors duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] hover:text-[#F4F4F5]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-5 py-8 sm:px-8 sm:py-10"
        >
          {/* Header Block */}
          <header className="border-b border-[#222222] pb-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
              <span className="text-[#A1A1AA]">{project.company}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <h2
              id="case-study-title"
              className="mt-4 text-2xl font-medium leading-[1.15] tracking-[-0.03em] text-[#F4F4F5] sm:text-3xl"
            >
              {project.title}
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-[1.65] text-[#A1A1AA] sm:text-base">
              {project.impactHeadline}
            </p>

            {/* Key Metrics Strip */}
            <dl className="mt-7 grid grid-cols-1 gap-4 border-t border-[#222222] pt-6 sm:grid-cols-3">
              {project.keyMetrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-1">
                  <dd className="tabular-nums-clean font-mono text-xl font-medium text-[#F4F4F5]">
                    {metric.value}
                  </dd>
                  <dt className="text-xs text-[#71717A]">{metric.label}</dt>
                </div>
              ))}
            </dl>
          </header>

          {/* 01. Contexto y Problema Operativo */}
          <section className="border-b border-[#222222] py-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
              01 / CONTEXTO Y PROBLEMA OPERATIVO
            </h3>
            <p className="mt-4 max-w-3xl text-sm leading-[1.75] text-[#F4F4F5] sm:text-[15px]">
              {project.problem}
            </p>
          </section>

          {/* 02. Decisiones de Producto, UX e Ingeniería */}
          <section className="border-b border-[#222222] py-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
              02 / DECISIONES DE PRODUCTO, UX E INGENIERÍA
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {project.decisions.map((decision, idx) => (
                <div
                  key={decision.title}
                  className="rounded-sm border border-[#222222] bg-[#0D0D0D] p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h4 className="text-base font-medium tracking-[-0.015em] text-[#F4F4F5]">
                      <span className="mr-2 font-mono text-xs text-[#71717A]">0{idx + 1}</span>
                      {decision.title}
                    </h4>
                  </div>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-[#71717A]">
                    Criterio UX / Ingeniería: {decision.rationale}
                  </p>
                  <p className="mt-3 text-sm leading-[1.7] text-[#A1A1AA]">{decision.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 03. Diagrama de Arquitectura / Flujo Técnico (+ Capturas opcionales) */}
          <section className="border-b border-[#222222] py-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
              03 / ARQUITECTURA Y FLUJO TÉCNICO
            </h3>

            <div className="mt-5 overflow-x-auto rounded-sm border border-[#222222] bg-[#0D0D0D] p-3 sm:p-4">
              <div className="min-w-[640px]">
                <ProjectDiagram projectId={project.id} variant="detailed" />
              </div>
            </div>

            <p className="mt-3 font-mono text-[11px] leading-relaxed text-[#71717A]">
              {project.architectureCaption}
            </p>

            {/* Optional screenshots gallery ready for future anonymized captures */}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshots.map((src, index) => (
                  <figure
                    key={src}
                    className="overflow-hidden rounded-sm border border-[#222222] bg-[#0A0A0A]"
                  >
                    <img
                      src={src}
                      alt={`${project.shortTitle} — captura ${index + 1}`}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  </figure>
                ))}
              </div>
            )}
          </section>

          {/* 04. Resultados Medibles y Stack Completo */}
          <section className="border-b border-[#222222] py-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
              04 / RESULTADOS MEDIBLES Y STACK COMPLETO
            </h3>

            <ul className="mt-5 space-y-3">
              {project.outcomes.map((outcome) => (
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
                {project.stack.map((tech) => (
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

          {/* Confidentiality Footnote + Next Case Navigation */}
          <footer className="pt-7">
            <div className="flex items-start gap-2.5 rounded-sm border border-[#222222] bg-[#0D0D0D] px-4 py-3 text-xs leading-relaxed text-[#71717A]">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#71717A]" strokeWidth={1.5} />
              <p>{project.confidentialityNote}</p>
            </div>

            {nextProject && nextProject.id !== project.id && (
              <div className="mt-6 flex flex-col justify-between gap-3 border-t border-[#222222] pt-6 sm:flex-row sm:items-center">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                  Siguiente caso de estudio
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group inline-flex items-center gap-2 text-left text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:text-[#FFFFFF]"
                >
                  <span>
                    {nextProject.index} · {nextProject.shortTitle}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#A1A1AA] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#F4F4F5]"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            )}
          </footer>
        </div>
      </div>
    </div>
  );
}
