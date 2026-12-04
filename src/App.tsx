import { useCallback, useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PrinciplesSection } from './components/PrinciplesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { projects, type Project } from './data/portfolio';

const CASE_PATH_PREFIX = '/caso/';
const LEGACY_HASH_PREFIX = '#caso/';

function findProjectById(rawId: string): Project | null {
  const cleanId = rawId.replace(/\/+$/, '');
  return projects.find((project) => project.id === cleanId) ?? null;
}

function getProjectFromLocation(): Project | null {
  const { pathname, hash } = window.location;

  if (pathname.startsWith(CASE_PATH_PREFIX)) {
    const id = pathname.slice(CASE_PATH_PREFIX.length);
    return findProjectById(id);
  }

  if (hash.startsWith(LEGACY_HASH_PREFIX)) {
    const id = hash.slice(LEGACY_HASH_PREFIX.length);
    return findProjectById(id);
  }

  return null;
}

export function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(() =>
    typeof window !== 'undefined' ? getProjectFromLocation() : null
  );

  // Manual scroll restoration + canonical clean URL handling on mount
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const { pathname, hash } = window.location;

    // Upgrade legacy #caso/<id> URLs cleanly to /caso/<id>
    if (hash.startsWith(LEGACY_HASH_PREFIX)) {
      const legacyId = hash.slice(LEGACY_HASH_PREFIX.length);
      const matched = findProjectById(legacyId);
      if (matched) {
        window.history.replaceState({ caseId: matched.id }, '', `${CASE_PATH_PREFIX}${matched.id}`);
        setActiveProject(matched);
        return;
      }
      window.history.replaceState(null, '', '/');
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    // If arriving on /caso/<unknown>, clean up back to /
    if (pathname.startsWith(CASE_PATH_PREFIX)) {
      const matched = getProjectFromLocation();
      if (!matched) {
        window.history.replaceState(null, '', '/');
        setActiveProject(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      return;
    }

    // Reloading or landing on / always shows Hero from top without stray hashes
    if (pathname === '/' || pathname === '') {
      if (hash) {
        window.history.replaceState(null, '', '/');
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  // Sync modal state with browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setActiveProject(getProjectFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setActiveProject(project);
    const targetPath = `${CASE_PATH_PREFIX}${project.id}`;
    if (window.location.pathname !== targetPath || window.location.hash !== '') {
      window.history.pushState({ caseId: project.id }, '', targetPath);
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveProject(null);
    if (window.location.pathname !== '/' || window.location.hash !== '') {
      window.history.pushState(null, '', '/');
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F4F4F5]">
      <Navbar />

      <main>
        <Hero />
        <ProjectsSection projects={projects} onSelectProject={handleSelectProject} />
        <PrinciplesSection />
        <ExperienceSection />
      </main>

      <ContactSection />

      <CaseStudyModal
        project={activeProject}
        allProjects={projects}
        onClose={handleCloseModal}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}

export default App;
