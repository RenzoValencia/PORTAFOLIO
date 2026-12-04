import { ArrowRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectDiagram } from './diagrams/ProjectDiagrams';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="proyectos" className="scroll-mt-20 border-b border-[#222222]">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 sm:mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
              01 / CASOS DE ESTUDIO
            </p>
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#F4F4F5] sm:text-3xl">
                Plataformas operativas en producción
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                Tres sistemas End-to-End diseñados y desplegados para operación eléctrica en campo,
                control geoespacial y analítica de datos en Electronorte S.A. (ENSA).
              </p>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Stacked Editorial Blocks */}
        <div className="flex flex-col gap-8">
          {projects.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 60}>
              <article
                className="group overflow-hidden rounded-sm border border-[#222222] bg-[#111111] transition-colors duration-200 hover:border-[#3A3A3A] hover:bg-[#161616]"
              >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Column: Editorial Context, Impact, Metrics, Stack & CTA */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    {/* Metadata row */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.05em] text-[#71717A]">
                      <span className="text-[#A1A1AA]">{project.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>{project.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <p className="mt-1 font-mono text-[11px] text-[#71717A]">{project.role}</p>

                    {/* Title */}
                    <h3 className="mt-4 text-xl font-medium leading-[1.2] tracking-[-0.025em] text-[#F4F4F5] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left transition-colors duration-150 hover:text-[#FFFFFF] focus:outline-none focus-visible:underline"
                      >
                        {project.title}
                      </button>
                    </h3>

                    {/* Summary */}
                    <p className="mt-3 text-sm leading-[1.65] text-[#A1A1AA]">
                      {project.summary}
                    </p>

                    {/* Key Metrics Row */}
                    <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-[#222222] py-4 sm:grid-cols-3 sm:gap-4">
                      {project.keyMetrics.map((metric) => (
                        <div key={metric.label} className="flex flex-col gap-0.5">
                          <dd className="tabular-nums-clean font-mono text-sm font-medium text-[#F4F4F5]">
                            {metric.value}
                          </dd>
                          <dt className="text-[11px] leading-snug text-[#71717A]">
                            {metric.label}
                          </dt>
                        </div>
                      ))}
                    </dl>

                    {/* Stack Tags */}
                    <ul
                      aria-label={`Tecnologías de ${project.shortTitle}`}
                      className="mt-5 flex flex-wrap gap-1.5"
                    >
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-sm border border-[#222222] bg-[#0A0A0A] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Case Study CTA */}
                  <div className="mt-7 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F4F5] transition-all duration-150 hover:text-[#FFFFFF] active:scale-[0.98]"
                    >
                      <span>Explorar caso de estudio</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#A1A1AA] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#F4F4F5]"
                        strokeWidth={1.5}
                      />
                    </button>
                  </div>
                </div>

                {/* Right Column: Pure Technical SVG Architecture Illustration */}
                <div className="flex flex-col justify-between border-t border-[#222222] bg-[#0D0D0D] lg:col-span-5 lg:border-l lg:border-t-0">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Abrir arquitectura detallada de ${project.title}`}
                    className="flex h-full w-full flex-col justify-center p-4 text-left transition-opacity duration-150 hover:opacity-95 focus:outline-none sm:p-5"
                  >
                    <div className="overflow-hidden rounded-sm border border-[#1E1E1E] bg-[#0D0D0D]">
                      <ProjectDiagram projectId={project.id} variant="preview" />
                    </div>
                    <div className="mt-3 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#71717A]">
                      <span>Esquema de sistema</span>
                      <span className="transition-colors duration-150 group-hover:text-[#A1A1AA]">
                        Ver detalle
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
