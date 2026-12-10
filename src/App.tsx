import { useState, useCallback } from 'react';
import { PROJECTS, ProjectCaseStudy } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ClientRibbon } from './components/ClientRibbon';
import { WorkShowcase } from './components/WorkShowcase';
import { CompetenciesSection } from './components/CompetenciesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactFooter } from './components/ContactFooter';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const currentIdx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
      if (currentIdx === -1) return;
      const nextIdx =
        direction === 'next'
          ? (currentIdx + 1) % PROJECTS.length
          : (currentIdx - 1 + PROJECTS.length) % PROJECTS.length;
      setSelectedProject(PROJECTS[nextIdx]);
    },
    [selectedProject],
  );

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-900">
      <Navbar onContactClick={scrollToContact} />

      <main>
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <ClientRibbon />
        <WorkShowcase onSelectProject={setSelectedProject} />
        <CompetenciesSection />
        <ExperienceSection onOpenResume={() => setResumeOpen(true)} />
        <ContactFooter />
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
