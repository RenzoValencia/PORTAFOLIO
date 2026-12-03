import { techStack, timelineEntries } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="trayectoria" className="scroll-mt-16 border-b border-[#222222]">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 flex flex-col gap-3 sm:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
            03 / TRAYECTORIA Y STACK
          </p>
          <h2 className="text-2xl font-medium tracking-[-0.025em] text-[#F4F4F5] sm:text-3xl">
            Experiencia, formación y herramientas
          </h2>
        </div>

        {/* Chronological Experience & Education */}
        <div>
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
            Experiencia y Formación
          </h3>

          <div className="border-t border-[#222222]">
            {timelineEntries.map((entry) => (
              <div
                key={`${entry.period}-${entry.role}`}
                className="grid grid-cols-1 gap-2 border-b border-[#222222] py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
              >
                <div className="sm:col-span-4 lg:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-[0.04em] text-[#71717A]">
                    {entry.period}
                  </span>
                </div>

                <div className="sm:col-span-8 lg:col-span-9">
                  <h4 className="text-base font-medium tracking-[-0.015em] text-[#F4F4F5]">
                    {entry.role}
                  </h4>
                  <p className="mt-1 text-sm text-[#A1A1AA]">
                    {entry.organization}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </p>
                  <p className="mt-2.5 max-w-2xl text-sm leading-[1.65] text-[#71717A]">
                    {entry.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack by Category */}
        <div className="mt-16 sm:mt-20">
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
            Stack Tecnológico
          </h3>

          <div className="border-t border-[#222222]">
            {techStack.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 gap-2.5 border-b border-[#222222] py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-5"
              >
                <div className="sm:col-span-4 lg:col-span-3">
                  <span className="font-mono text-xs text-[#A1A1AA]">{group.category}</span>
                </div>
                <div className="sm:col-span-8 lg:col-span-9">
                  <p className="font-mono text-xs leading-[1.9] text-[#F4F4F5] sm:text-[13px]">
                    {group.items.join(' · ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
