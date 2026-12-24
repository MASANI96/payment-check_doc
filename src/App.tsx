import { useCallback, useEffect, useState } from 'react';
import { SECTIONS } from './data/proposalData';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { WorkflowSection } from './components/WorkflowSection';
import { PerspectivesSection } from './components/PerspectivesSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { IntegrationSection } from './components/IntegrationSection';
import { RoadmapSection } from './components/RoadmapSection';
import { ClosingSection } from './components/ClosingSection';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>(SECTIONS[0].id);

  const navigateToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSectionId(id);
    }
  }, []);

  const activeIndex = Math.max(
    0,
    SECTIONS.findIndex((s) => s.id === activeSectionId)
  );

  const goPrev = useCallback(() => {
    if (activeIndex > 0) {
      navigateToSection(SECTIONS[activeIndex - 1].id);
    }
  }, [activeIndex, navigateToSection]);

  const goNext = useCallback(() => {
    if (activeIndex < SECTIONS.length - 1) {
      navigateToSection(SECTIONS[activeIndex + 1].id);
    }
  }, [activeIndex, navigateToSection]);

  // Track visible section silently with IntersectionObserver
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const ratioMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratioMap.set(entry.target.id, entry.intersectionRatio);
        });

        let bestId: string | null = null;
        let bestRatio = 0;
        ratioMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && bestRatio > 0.08) {
          setActiveSectionId(bestId);
        }
      },
      {
        rootMargin: '-64px 0px -35% 0px',
        threshold: [0.05, 0.15, 0.3, 0.5, 0.75],
      }
    );

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) {
        observer.observe(el);
      }
    });

    observers.push(observer);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Keyboard slide navigation (PageUp / PageDown / Alt+ArrowLeft / Alt+ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (e.key === 'PageDown' || (e.altKey && e.key === 'ArrowRight')) {
        if (activeIndex < SECTIONS.length - 1) {
          e.preventDefault();
          goNext();
        }
      } else if (e.key === 'PageUp' || (e.altKey && e.key === 'ArrowLeft')) {
        if (activeIndex > 0) {
          e.preventDefault();
          goPrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, goNext, goPrev]);

  const progressRatio = (activeIndex + 1) / SECTIONS.length;

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1E293B]">
      <HeaderNav
        activeSectionId={activeSectionId}
        onNavigate={navigateToSection}
        onPrev={goPrev}
        onNext={goNext}
        canPrev={activeIndex > 0}
        canNext={activeIndex < SECTIONS.length - 1}
        progressRatio={progressRatio}
      />

      <main>
        <HeroSection onStart={() => navigateToSection('current-flow')} />
        <WorkflowSection />
        <PerspectivesSection />
        <BeforeAfterSection />
        <IntegrationSection />
        <RoadmapSection />
        <ClosingSection />
      </main>
    </div>
  );
}
