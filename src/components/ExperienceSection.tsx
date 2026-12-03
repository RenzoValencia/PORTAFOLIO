import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  credentials,
  experienceEntries,
  techStack,
  type Credential,
} from '../data/portfolio';
import { CertificateModal } from './CertificateModal';

export function ExperienceSection() {
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);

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

        {/* Work Experience */}
        <div>
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
            Experiencia
          </h3>

          <div className="border-t border-[#222222]">
            {experienceEntries.map((entry) => (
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

        {/* Academic Background & Relevant Technical Credentials */}
        <div className="mt-14 sm:mt-16">
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
            Formación y Certificaciones
          </h3>

          <div className="border-t border-[#222222]">
            {credentials.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 gap-2 border-b border-[#222222] py-6 sm:grid-cols-12 sm:gap-6 sm:py-6"
              >
                <div className="sm:col-span-4 lg:col-span-3">
                  <span className="font-mono text-xs uppercase tracking-[0.04em] text-[#71717A]">
                    {item.period}
                  </span>
                </div>

                <div className="flex flex-col justify-between gap-4 sm:col-span-8 lg:col-span-9 md:flex-row md:items-start">
                  <div className="min-w-0">
                    <h4 className="text-base font-medium tracking-[-0.015em] text-[#F4F4F5]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      {item.issuer}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                    {item.detail && (
                      <p className="mt-2 max-w-xl text-sm leading-[1.65] text-[#71717A]">
                        {item.detail}
                      </p>
                    )}
                  </div>

                  {item.certificateUrl && (
                    <button
                      type="button"
                      onClick={() => setSelectedCredential(item)}
                      className="group inline-flex w-fit shrink-0 items-center gap-1.5 rounded-sm border border-[#222222] bg-[#111111] px-2.5 py-1.5 font-mono text-[11px] text-[#A1A1AA] transition-colors duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] hover:text-[#F4F4F5]"
                    >
                      <span>Ver certificado</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#71717A] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F5]"
                        strokeWidth={1.5}
                      />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack by Category */}
        <div className="mt-14 sm:mt-16">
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

      <CertificateModal
        credential={selectedCredential}
        onClose={() => setSelectedCredential(null)}
      />
    </section>
  );
}
