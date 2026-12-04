import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navigationLinks, siteProfile } from '../data/portfolio';
import { scrollToSection, scrollToTop, type SectionId } from '../utils/navigation';

const SECTION_IDS: SectionId[] = navigationLinks.map((link) => link.id);

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reading progress bar (1px) + Navbar scroll state updated via requestAnimationFrame at 60fps
  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const scrollTop = window.scrollY;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      setIsScrolled(scrollTop > 16);

      if (scrollTop < 140) {
        setActiveSection(null);
      } else if (scrollable > 0 && scrollTop >= scrollable - 36) {
        setActiveSection('contacto');
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  // Scroll Spy using IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const visibleRatios = new Map<SectionId, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (window.scrollY < 140) {
          setActiveSection(null);
          return;
        }

        const doc = document.documentElement;
        if (
          doc.scrollHeight - window.innerHeight > 0 &&
          window.scrollY >= doc.scrollHeight - window.innerHeight - 36
        ) {
          setActiveSection('contacto');
          return;
        }

        if (visibleRatios.size > 0) {
          let topSection: SectionId | null = null;
          let maxRatio = -1;
          for (const id of SECTION_IDS) {
            const ratio = visibleRatios.get(id);
            if (ratio !== undefined && ratio >= maxRatio) {
              maxRatio = ratio;
              topSection = id;
            }
          }
          if (topSection) {
            setActiveSection(topSection);
          }
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    for (const id of SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200 ease-out ${
        isScrolled || mobileMenuOpen
          ? 'border-[#222222] bg-[#0A0A0A]/92 backdrop-blur-md'
          : 'border-transparent bg-[#0A0A0A]/80 backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8">
        <a
          href="/"
          onClick={(event) => {
            scrollToTop(event);
            setMobileMenuOpen(false);
          }}
          className="text-sm font-medium tracking-[-0.015em] text-[#F4F4F5] transition-opacity duration-150 hover:opacity-80"
        >
          {siteProfile.name}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-7">
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href="/"
                    onClick={(event) => scrollToSection(link.id, event)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex py-1 text-[13px] transition-colors duration-200 ${
                      isActive ? 'text-[#F4F4F5]' : 'text-[#71717A] hover:text-[#F4F4F5]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#FFFFFF] transition-transform duration-200 ease-editorial motion-reduce:transition-none ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={siteProfile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-sm border border-[#222222] bg-[#111111] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-[#F4F4F5] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98]"
          >
            <Download className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.5} />
            <span>Descargar CV</span>
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#222222] bg-[#111111] text-[#F4F4F5] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98] md:hidden"
        >
          <Menu
            className={`absolute h-4 w-4 transition-all duration-150 ${
              mobileMenuOpen ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
            }`}
            strokeWidth={1.5}
          />
          <X
            className={`absolute h-4 w-4 transition-all duration-150 ${
              mobileMenuOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
            }`}
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* 1px Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
      >
        <div
          ref={progressBarRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-full w-full origin-left bg-white/70 will-change-transform"
        />
      </div>

      {/* Smooth Animated Mobile Dropdown */}
      <div
        id="mobile-nav"
        aria-hidden={!mobileMenuOpen}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-200 ease-editorial motion-reduce:transition-none md:hidden ${
          mobileMenuOpen
            ? 'grid-rows-[1fr] border-t border-[#222222] opacity-100'
            : 'pointer-events-none grid-rows-[0fr] border-t border-transparent opacity-0'
        }`}
      >
        <div className="overflow-hidden bg-[#0A0A0A]">
          <nav aria-label="Navegación móvil" className="flex flex-col px-6 py-5">
            {navigationLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href="/"
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(event) => {
                    scrollToSection(link.id, event);
                    setMobileMenuOpen(false);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between border-b border-[#222222] py-3 text-sm transition-colors duration-200 ${
                    isActive ? 'text-[#F4F4F5]' : 'text-[#71717A] hover:text-[#F4F4F5]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`h-px w-4 origin-right bg-[#FFFFFF] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
            <div className="pt-4">
              <a
                href={siteProfile.cvUrl}
                download
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#222222] bg-[#111111] px-4 py-2.5 font-mono text-[12px] uppercase tracking-[0.04em] text-[#F4F4F5] transition-all duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] active:scale-[0.98]"
              >
                <Download className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.5} />
                <span>Descargar CV</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
