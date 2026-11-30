import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileSpreadsheet,
  LayoutGrid,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { SLIDES } from './data/slides';
import { OverviewModal } from './components/OverviewModal';
import { SheetsModal } from './components/SheetsModal';
import { downloadPresentationPptx } from './utils/pptxExport';
import { Slide01Intro } from './components/slides/Slide01Intro';
import { Slide02Definition } from './components/slides/Slide02Definition';
import { Slide03Principle } from './components/slides/Slide03Principle';
import { Slide04MathModel } from './components/slides/Slide04MathModel';
import { Slide05UseCases } from './components/slides/Slide05UseCases';
import { Slide06Assumptions } from './components/slides/Slide06Assumptions';
import { Slide07Interpretation } from './components/slides/Slide07Interpretation';
import { Slide08Conclusion } from './components/slides/Slide08Conclusion';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isSheetsOpen, setIsSheetsOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isExportingPptx, setIsExportingPptx] = useState(false);

  const totalSlides = SLIDES.length;
  const isFirstSlide = currentIndex === 0;
  const isLastSlide = currentIndex === totalSlides - 1;
  const progressPercent = ((currentIndex + 1) / totalSlides) * 100;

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

  const handleFinish = useCallback(async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } catch {
        // Ignore fullscreen exit restrictions inside iframes
      }
    }
    setIsOverviewOpen(true);
  }, []);

  const handleExportPptx = useCallback(async () => {
    if (isExportingPptx) return;
    setIsExportingPptx(true);
    try {
      await downloadPresentationPptx();
    } finally {
      setIsExportingPptx(false);
    }
  }, [isExportingPptx]);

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

      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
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
        return <Slide01Intro />;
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
        return <Slide01Intro />;
    }
  };

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-slate-100/70 text-slate-900">
      {/* Full-Area Presentation Stage */}
      <main className="flex-1 min-h-0 px-3 sm:px-6 lg:px-8 pt-3 sm:pt-5 pb-3 flex items-center justify-center">
        <div
          data-testid="slide-stage"
          data-slide-number={currentIndex + 1}
          className="w-full max-w-[1440px] lg:h-full"
        >
          <div key={currentIndex} className="slide-enter h-full w-full">
            {renderSlide()}
          </div>
        </div>
      </main>

      {/* Presentation Bottom Dock with Progress Bar & Controls */}
      <footer className="shrink-0 bg-white border-t border-slate-200">
        {/* Subtle Horizontal Progress Bar */}
        <div
          role="progressbar"
          aria-label="Progression de la présentation"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalSlides}
          className="h-1 w-full bg-slate-200 overflow-hidden"
        >
          <div
            className="h-full bg-teal-600 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: Subtle Presentation Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsOverviewOpen(true)}
              aria-label="Vue d'ensemble des diapositives"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              <span className="hidden md:inline">Diapositives</span>
            </button>

            <button
              type="button"
              onClick={() => void handleExportPptx()}
              disabled={isExportingPptx}
              aria-label="Exporter la présentation au format PPTX"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-teal-500 hover:bg-teal-50/50 disabled:opacity-60 cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
              <span className="hidden lg:inline">
                {isExportingPptx ? 'Export...' : 'Exporter PPTX'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsSheetsOpen(true)}
              aria-label="Google Sheets"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-teal-500 hover:bg-teal-50/50 cursor-pointer whitespace-nowrap"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
              <span className="hidden lg:inline">Google Sheets</span>
            </button>
          </div>

          {/* Center: Previous / Counter / Next (or Finish on final slide) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={isFirstSlide}
              aria-label="Diapositive précédente"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-slate-50 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Précédent</span>
            </button>

            <button
              type="button"
              onClick={() => setIsOverviewOpen(true)}
              aria-label={`Diapositive ${currentIndex + 1} sur ${totalSlides}`}
              className="min-w-[58px] rounded-md bg-slate-100 px-2.5 py-1.5 text-center text-xs font-mono font-semibold text-navy-900 tabular-nums hover:bg-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              {currentIndex + 1} / {totalSlides}
            </button>

            {isLastSlide ? (
              <button
                type="button"
                onClick={() => void handleFinish()}
                aria-label="Terminer la présentation"
                className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800 cursor-pointer whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="h-4 w-4 text-teal-400" aria-hidden="true" />
                <span>Terminer</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Diapositive suivante"
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-teal-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="hidden sm:inline">Suivant</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Right: Fullscreen toggle */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={isFullscreen ? 'Quitter le plein écran' : 'Mode plein écran'}
              className="inline-flex h-8 w-8 sm:h-9 sm:w-auto sm:px-3 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy-900 cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Quitter</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden md:inline">Plein écran</span>
                </>
              )}
            </button>
          </div>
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
