import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  LayoutGrid,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { SLIDES } from './data/slides';
import { OverviewModal } from './components/OverviewModal';
import { SheetsModal } from './components/SheetsModal';
import { Slide01Intro } from './components/slides/Slide01Intro';
import { Slide02Definition } from './components/slides/Slide02Definition';
import { Slide03Principle } from './components/slides/Slide03Principle';
import { Slide04MathModel } from './components/slides/Slide04MathModel';
import { Slide05UseCases } from './components/slides/Slide05UseCases';
import { Slide06Assumptions } from './components/slides/Slide06Assumptions';
import { Slide07Interpretation } from './components/slides/Slide07Interpretation';
import { Slide08Conclusion } from './components/slides/Slide08Conclusion';

const TOP_SECTION_LINKS = [
  { label: 'Introduction', slideIndex: 0 },
  { label: 'Définition', slideIndex: 1 },
  { label: 'Modèle', slideIndex: 3 },
  { label: 'Hypothèses', slideIndex: 5 },
  { label: 'Conclusion', slideIndex: 7 },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isSheetsOpen, setIsSheetsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = SLIDES.length;

  const goToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      setCurrentIndex(clamped);
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fullscreen may be restricted inside embedded iframes
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (isSheetsOpen) {
          setIsSheetsOpen(false);
          return;
        }
        if (isOverviewOpen) {
          setIsOverviewOpen(false);
          return;
        }
      }
      if (isSheetsOpen || isOverviewOpen) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, isOverviewOpen, isSheetsOpen]);

  const renderSlide = () => {
    switch (currentIndex) {
      case 0:
        return <Slide01Intro onNext={handleNext} />;
      case 1:
        return <Slide02Definition />;
      case 2:
        return <Slide03Principle />;
      case 3:
        return <Slide04MathModel />;
      case 4:
        return <Slide05UseCases />;
      case 5:
        return <Slide06Assumptions />;
      case 6:
        return <Slide07Interpretation />;
      case 7:
        return <Slide08Conclusion />;
      default:
        return <Slide01Intro onNext={handleNext} />;
    }
  };

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-white text-slate-900">
      {/* Clean 3-zone Top Navigation Bar */}
      <header className="shrink-0 bg-white border-b border-slate-200 px-4 sm:px-8 h-14 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => goToSlide(0)}
          className="text-sm sm:text-base font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0 hover:text-teal-700 transition-colors cursor-pointer"
        >
          Analyse Multivariée
        </button>

        <nav
          aria-label="Sections principales"
          className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium text-slate-600"
        >
          {TOP_SECTION_LINKS.map((link) => {
            const isSectionActive = currentIndex === link.slideIndex;
            return (
              <button
                key={link.label}
                type="button"
                onClick={() => goToSlide(link.slideIndex)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 border-b-2 ${
                  isSectionActive
                    ? 'border-teal-600 text-navy-900 font-semibold'
                    : 'border-transparent hover:text-navy-900'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSheetsOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-teal-500 hover:bg-teal-50/50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
            <span>Google Sheets</span>
          </button>

          <button
            type="button"
            onClick={() => setIsOverviewOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Vue d&apos;ensemble</span>
          </button>
        </div>
      </header>

      {/* Central 16:9 Presentation Stage */}
      <main className="flex-1 min-h-0 px-3 sm:px-6 lg:px-10 py-3 sm:py-4 flex items-center justify-center">
        <div
          data-testid="slide-stage"
          data-slide-number={currentIndex + 1}
          className="w-full max-w-[1280px] lg:h-full lg:max-h-[740px]"
        >
          <div key={currentIndex} className="slide-enter h-full w-full">
            {renderSlide()}
          </div>
        </div>
      </main>

        {/* Bottom Presentation Controls */}
        <footer className="shrink-0 bg-white border-t border-slate-200 px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
            aria-label="Diapositive précédente"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Précédent</span>
          </button>

          {/* 1-8 Slide index controls */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            {SLIDES.map((slide, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Diapositive ${slide.id} : ${slide.title}`}
                  aria-current={active ? 'step' : undefined}
                  className={`h-8 min-w-8 px-2 rounded-md text-xs font-mono font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-navy-900'
                  }`}
                >
                  {slide.id}
                </button>
              );
            })}
            <span className="hidden sm:inline-block ml-2 text-xs text-slate-500 font-mono tabular-nums whitespace-nowrap">
              {currentIndex + 1} / {totalSlides}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Quitter le plein écran' : 'Mode plein écran'}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-900 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === totalSlides - 1}
              aria-label="Diapositive suivante"
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Suivant</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </footer>

      <OverviewModal
        isOpen={isOverviewOpen}
        currentSlide={currentIndex}
        onSelectSlide={goToSlide}
        onClose={() => setIsOverviewOpen(false)}
      />

      <SheetsModal isOpen={isSheetsOpen} onClose={() => setIsSheetsOpen(false)} />
    </div>
  );
}
