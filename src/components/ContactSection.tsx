import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';
import { contactContent, siteProfile } from '../data/portfolio';
import { scrollToTop } from '../utils/navigation';
import { Reveal } from './Reveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteProfile.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = siteProfile.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <footer id="contacto" className="scroll-mt-20 bg-[#0A0A0A]">
      <div className="mx-auto max-w-5xl px-6 pb-12 pt-20 sm:px-8 sm:pt-28">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#71717A]">
            04 / CONTACTO
          </p>

          <h2 className="mt-4 max-w-2xl text-2xl font-medium tracking-[-0.03em] text-[#F4F4F5] sm:text-4xl">
            {contactContent.heading}
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-[1.65] text-[#A1A1AA] sm:text-base">
            {contactContent.subtitle}
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-2.5 rounded-sm bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <span className="relative inline-flex h-4 w-4 shrink-0 items-center justify-center">
                <Copy
                  className={`absolute h-4 w-4 transition-all duration-150 ease-out motion-reduce:transition-none ${
                    copied ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
                  }`}
                  strokeWidth={1.5}
                />
                <Check
                  className={`absolute h-4 w-4 transition-all duration-150 ease-out motion-reduce:transition-none ${
                    copied ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                  }`}
                  strokeWidth={1.75}
                />
              </span>
              <span className={copied ? 'text-sm' : 'font-mono text-xs sm:text-[13px]'}>
                {copied ? 'Correo copiado' : siteProfile.email}
              </span>
            </button>

            <a
              href={siteProfile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-sm border border-[#222222] bg-[#111111] px-4 py-2.5 text-sm text-[#F4F4F5] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#71717A] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F5]"
                strokeWidth={1.5}
              />
            </a>

            <a
              href={siteProfile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-sm border border-[#222222] bg-[#111111] px-4 py-2.5 text-sm text-[#F4F4F5] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98]"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="h-4 w-4 text-[#71717A] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F4F4F5]"
                strokeWidth={1.5}
              />
            </a>

            <a
              href={siteProfile.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-sm border border-[#222222] bg-[#111111] px-4 py-2.5 text-sm text-[#F4F4F5] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98]"
            >
              <Download className="h-4 w-4 text-[#A1A1AA]" strokeWidth={1.5} />
              <span>Descargar CV</span>
            </a>
          </div>
        </Reveal>

        {/* Minimalist Single-Line Footer */}
        <div className="mt-20 flex flex-col justify-between gap-2 border-t border-[#222222] pt-6 font-mono text-[11px] text-[#71717A] sm:mt-24 sm:flex-row sm:items-center">
          <span>{siteProfile.footerText}</span>
          <a
            href="/"
            onClick={scrollToTop}
            className="transition-colors duration-150 hover:text-[#F4F4F5]"
          >
            Volver arriba
          </a>
        </div>
      </div>
    </footer>
  );
}
