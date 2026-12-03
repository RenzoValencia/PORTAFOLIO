import { useCallback, useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PrinciplesSection } from './components/PrinciplesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { projects, type Project } from './data/portfolio';

const CASE_HASH_PREFIX = '#caso/';

function getProjectFromHash(): Project | null {
  const hash = window.location.hash;
  if (!hash.startsWith(CASE_HASH_PREFIX)) {
    return null;
  }
  const id = hash.slice(CASE_HASH_PREFIX.length);
  return projects.find((project) => project.id === id) ?? null;
}

export function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(() =>
    typeof window !== 'undefined' ? getProjectFromHash() : null
  );

  useEffect(() => {
    const handleHashChange = () => {
      setActiveProject(getProjectFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setActiveProject(project);
    const targetHash = `${CASE_HASH_PREFIX}${project.id}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveProject(null);
    if (window.location.hash.startsWith(CASE_HASH_PREFIX)) {
      window.history.replaceState(null, '', '#proyectos');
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
