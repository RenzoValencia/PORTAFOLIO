import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { heroMetrics, siteProfile } from '../data/portfolio';
import { scrollToSection } from '../utils/navigation';

export function Hero() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section id="inicio" className="border-b border-[#222222]">
      <div className="mx-auto flex max-w-5xl flex-col justify-between px-6 pb-8 pt-10 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:pb-8 lg:pt-8">
        {/* Asymmetric Editorial Split Layout */}
        <div className="my-auto grid grid-cols-1 items-center gap-8 py-2 lg:grid-cols-12 lg:gap-12 lg:py-4">
          {/* Left Column: Editorial Introduction & Actions */}
          <div className="lg:col-span-7">
            {/* Availability status indicator (0ms) */}
            <div
              style={{ animationDelay: '0ms' }}
              className="animate-hero-enter mb-5 inline-flex items-center gap-2.5 sm:mb-6"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#A1A1AA]">
                {siteProfile.availability}
              </span>
            </div>

            {/* Compact Authoritative Headline (60ms) */}
            <h1
              style={{ animationDelay: '60ms' }}
              className="animate-hero-enter text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl lg:text-[2.85rem]"
            >
              {siteProfile.headline}
            </h1>

            {/* Concise Subtitle (120ms) */}
            <p
              style={{ animationDelay: '120ms' }}
              className="animate-hero-enter mt-5 max-w-xl text-sm leading-[1.65] text-[#A1A1AA] sm:text-base"
            >
              {siteProfile.subtitle}
            </p>

            {/* Primary & Secondary Actions (180ms) */}
            <div
              style={{ animationDelay: '180ms' }}
              className="animate-hero-enter mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="/"
                onClick={(event) => scrollToSection('proyectos', event)}
                className="group inline-flex items-center gap-2 rounded-sm bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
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
                className="inline-flex items-center gap-2 rounded-sm border border-[#222222] bg-[#111111] px-4 py-2.5 text-sm font-medium text-[#F4F4F5] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98]"
              >
                <Download className="h-4 w-4 text-[#A1A1AA]" strokeWidth={1.5} />
                <span>Descargar CV</span>
              </a>

              <div className="flex items-center gap-5 pt-1 sm:pl-2 sm:pt-0">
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
          </div>

          {/* Right Column: Editorial Portrait Card (180ms) */}
          <div style={{ animationDelay: '180ms' }} className="animate-hero-enter lg:col-span-5">
            <figure className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#222222] bg-[#111111] transition-colors duration-200 hover:border-[#3A3A3A] lg:ml-auto lg:aspect-[4/4.5] lg:max-w-[325px]">
              {!portraitFailed ? (
                <img
                  src={siteProfile.portraitUrl}
                  alt={`Retrato de ${siteProfile.fullName}`}
                  loading="eager"
                  onError={() => setPortraitFailed(true)}
                  className="h-full w-full object-cover object-top grayscale-[25%] contrast-[1.04] transition duration-300 group-hover:grayscale-0"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#111111] px-6 text-center">
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
                  >
                    <defs>
                      <pattern
                        id="portrait-fallback-grid"
                        width="16"
                        height="16"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle cx="1" cy="1" r="0.7" fill="#222222" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#portrait-fallback-grid)" />
                  </svg>
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-sm border border-[#222222] bg-[#0A0A0A] font-mono text-lg font-medium tracking-[-0.02em] text-[#F4F4F5]">
                    RV
                  </div>
                  <p className="relative mt-4 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A]">
                    Chiclayo · Perú
                  </p>
                </div>
              )}

              {/* Subtle bottom dark scrim for legible editorial caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/30 to-transparent"
              />

              <figcaption className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[#F4F4F5]/90 sm:text-[11px]">
                <span>{siteProfile.portraitCaption}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Bottom Tabular Metrics Bar + Subtle Desktop Scroll Cue (240ms) */}
        <div
          style={{ animationDelay: '240ms' }}
          className="animate-hero-enter mt-6 flex flex-col gap-6 border-t border-[#222222] pt-6 lg:mt-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1">
                <dt className="order-2 text-[11px] leading-snug text-[#71717A] sm:text-xs">
                  {metric.label}
                </dt>
                <dd className="tabular-nums-clean order-1 font-mono text-xl font-medium tracking-[-0.02em] text-[#F4F4F5] sm:text-2xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href="/"
            onClick={(event) => scrollToSection('proyectos', event)}
            className="group hidden shrink-0 items-center gap-1.5 pb-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#71717A] transition-colors duration-150 hover:text-[#F4F4F5] lg:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
