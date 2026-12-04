import { engineeringPrinciples } from '../data/portfolio';
import { Reveal } from './Reveal';

export function PrinciplesSection() {
  return (
    <section id="enfoque" className="scroll-mt-20 border-b border-[#222222]">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="mb-12 flex flex-col gap-3 sm:mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
              02 / ENFOQUE DE INGENIERÍA Y PRODUCTO
            </p>
            <h2 className="max-w-2xl text-2xl font-medium tracking-[-0.025em] text-[#F4F4F5] sm:text-3xl">
              Criterio técnico orientado a operación real y experiencia de usuario
            </h2>
          </div>
        </Reveal>

        {/* 2x2 Editorial Grid with shared 1px borders */}
        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 gap-px border border-[#222222] bg-[#222222] md:grid-cols-2">
            {engineeringPrinciples.map((principle) => (
              <article
                key={principle.index}
                className="flex flex-col justify-between bg-[#0A0A0A] p-7 transition-colors duration-150 hover:bg-[#111111] sm:p-9"
              >
                <div>
                  <span className="font-mono text-xs text-[#71717A]">{principle.index}</span>
                  <h3 className="mt-4 text-lg font-medium tracking-[-0.02em] text-[#F4F4F5]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#A1A1AA]">
                    {principle.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#1C1C1C] pt-4 font-mono text-[11px] text-[#71717A]">
                  {principle.keywords.map((keyword) => (
                    <span key={keyword}>{keyword}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
