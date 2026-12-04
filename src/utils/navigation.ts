import type { MouseEvent } from 'react';

export type SectionId = 'proyectos' | 'enfoque' | 'trayectoria' | 'contacto';

function resetUrlToRoot() {
  if (window.location.pathname !== '/' || window.location.hash !== '') {
    window.history.replaceState(null, '', '/');
  }
}

export function scrollToSection(sectionId: SectionId, event?: MouseEvent<HTMLElement>) {
  event?.preventDefault();
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  resetUrlToRoot();
}

export function scrollToTop(event?: MouseEvent<HTMLElement>) {
  event?.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  resetUrlToRoot();
}
