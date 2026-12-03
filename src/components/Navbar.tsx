import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navigationLinks, siteProfile } from '../data/portfolio';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#222222] bg-[#0A0A0A]/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8">
        <a
          href="#inicio"
          className="text-sm font-medium tracking-[-0.015em] text-[#F4F4F5] transition-opacity duration-150 hover:opacity-80"
        >
          {siteProfile.name}
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-7">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[13px] text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={siteProfile.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-sm border border-[#222222] bg-[#111111] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-[#F4F4F5] transition-colors duration-150 hover:border-[#3A3A3A] hover:bg-[#161616]"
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
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#222222] bg-[#111111] text-[#F4F4F5] transition-colors duration-150 hover:border-[#3A3A3A] hover:bg-[#161616] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#222222] bg-[#0A0A0A] px-6 py-5 md:hidden"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#222222] py-3 text-sm text-[#A1A1AA] transition-colors duration-150 hover:text-[#F4F4F5]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href={siteProfile.cvUrl}
                download
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#222222] bg-[#111111] px-4 py-2.5 font-mono text-[12px] uppercase tracking-[0.04em] text-[#F4F4F5] transition-colors duration-150 hover:border-[#3A3A3A] hover:bg-[#161616]"
              >
                <Download className="h-3.5 w-3.5 text-[#A1A1AA]" strokeWidth={1.5} />
                <span>Descargar CV</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
