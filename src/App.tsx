import { useState, useCallback, useEffect } from 'react';
import { PROJECTS, ProjectCaseStudy } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ClientRibbon } from './components/ClientRibbon';
import { WorkShowcase } from './components/WorkShowcase';
import { CompetenciesSection } from './components/CompetenciesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyPage } from './components/CaseStudyPage';
import { ResumeModal } from './components/ResumeModal';

function getProjectFromHash(): ProjectCaseStudy | null {
  const hash = window.location.hash;
  if (hash.startsWith('#case-study/')) {
    const id = hash.replace('#case-study/', '');
    return PROJECTS.find((p) => p.id === id) ?? null;
  }
  return null;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(() =>
    getProjectFromHash(),
  );
  const [caseStudyFocus, setCaseStudyFocus] = useState<'overview' | 'prototype'>('overview');
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setSelectedProject(getProjectFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenCaseStudy = useCallback(
    (project: ProjectCaseStudy, focusSection: 'overview' | 'prototype' = 'overview') => {
      setCaseStudyFocus(focusSection);
      setSelectedProject(project);
      window.history.pushState(null, '', `#case-study/${project.id}`);
    },
    [],
  );

  const handleBackToWork = useCallback(() => {
    setSelectedProject(null);
    window.history.pushState(null, '', '#work');
    setTimeout(() => {
      const el = document.getElementById('work');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (selectedProject) {
        setSelectedProject(null);
        window.history.pushState(null, '', `#${sectionId}`);
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [selectedProject],
  );

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const currentIdx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
      if (currentIdx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (currentIdx + 1) % PROJECTS.length
          : (currentIdx - 1 + PROJECTS.length) % PROJECTS.length;
      const nextProject = PROJECTS[nextIdx];
      setCaseStudyFocus('overview');
      setSelectedProject(nextProject);
      window.history.pushState(null, '', `#case-study/${nextProject.id}`);
    },
    [selectedProject],
  );

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-900">
      <Navbar
        onContactClick={() => handleNavigateSection('contact')}
        onNavigateSection={handleNavigateSection}
      />

      {selectedProject ? (
        <main>
          <CaseStudyPage
            project={selectedProject}
            initialFocus={caseStudyFocus}
            onBack={handleBackToWork}
            onNavigate={handleNavigateProject}
          />
          <ContactFooter onNavigateSection={handleNavigateSection} />
        </main>
      ) : (
        <main>
          <HeroSection onOpenResume={() => setResumeOpen(true)} />
          <ClientRibbon />
          <WorkShowcase onOpenCaseStudy={handleOpenCaseStudy} />
          <CompetenciesSection />
          <ExperienceSection onOpenResume={() => setResumeOpen(true)} />
          <ContactFooter onNavigateSection={handleNavigateSection} />
        </main>
      )}

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
