import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { heroMetrics, siteProfile } from '../data/portfolio';

export function Hero() {
  return (
    <section id="inicio" className="border-b border-[#222222]">
      <div className="mx-auto max-w-5xl px-6 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:pt-28">
        {/* Availability status indicator */}
        <div className="mb-8 inline-flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#A1A1AA] sm:text-xs">
            {siteProfile.availability}
          </span>
        </div>

        {/* Editorial Headline */}
        <h1 className="max-w-4xl text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#F4F4F5] sm:text-5xl lg:text-[52px]">
          {siteProfile.headline}
        </h1>

        {/* Concise Technical Subtitle */}
        <p className="mt-6 max-w-2xl text-base leading-[1.65] text-[#A1A1AA] sm:text-[17px]">
          {siteProfile.subtitle}
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#proyectos"
            className="group inline-flex items-center gap-2 rounded-sm bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-opacity duration-150 hover:opacity-90"
          >
            <span>Ver casos de estudio</span>
            <ArrowDown
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>

          <a
            href={siteProfile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-sm border border-[#222222] bg-[#111111] px-4 py-2.5 text-sm font-medium text-[#F4F4F5] transition-colors duration-150 hover:border-[#3A3A3A] hover:bg-[#161616]"
          >
            <Download className="h-4 w-4 text-[#A1A1AA]" strokeWidth={1.5} />
            <span>Descargar CV</span>
          </a>

          <div className="flex items-center gap-5 pl-1 pt-1 sm:pl-3 sm:pt-0">
            <a
              href={siteProfile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 text-sm text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#71717A] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F5]"
                strokeWidth={1.5}
              />
            </a>
            <a
              href={siteProfile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 text-sm text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#71717A] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F5]"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>

        {/* Tabular Metrics Strip */}
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[#222222] pt-8 sm:mt-16 sm:pt-10 lg:grid-cols-4">
          {heroMetrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1.5">
              <dt className="order-2 text-xs leading-snug text-[#71717A] sm:text-[13px]">
                {metric.label}
              </dt>
              <dd className="tabular-nums-clean order-1 font-mono text-2xl font-medium tracking-[-0.02em] text-[#F4F4F5] sm:text-[28px]">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
