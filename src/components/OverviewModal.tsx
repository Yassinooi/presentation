import { X } from 'lucide-react';
import { SLIDES } from '../data/slides';

interface OverviewModalProps {
  isOpen: boolean;
  currentSlide: number;
  onSelectSlide: (slideIndex: number) => void;
  onClose: () => void;
}

export function OverviewModal({
  isOpen,
  currentSlide,
  onSelectSlide,
  onClose,
}: OverviewModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="overview-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 sm:p-6 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="overview-dialog-title" className="text-lg font-bold text-navy-900">
              Vue d&apos;ensemble de la présentation
            </h2>
            <p className="text-xs text-slate-500">
              Sélectionnez une diapositive pour y accéder directement (8 diapositives)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la vue d'ensemble"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy-900 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 max-h-[75vh] overflow-y-auto">
          {SLIDES.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelectSlide(idx);
                  onClose();
                }}
                aria-current={isActive ? 'step' : undefined}
                className={`group text-left rounded-xl border p-4 transition-all cursor-pointer flex flex-col justify-between min-h-[132px] ${
                  isActive
                    ? 'bg-teal-50/70 border-teal-500 text-navy-900 shadow-xs'
                    : 'bg-white border-slate-200 text-navy-900 hover:border-teal-400 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      isActive ? 'text-teal-700' : 'text-teal-700'
                    }`}
                  >
                    {String(slide.id).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[11px] uppercase tracking-wider ${
                      isActive ? 'text-teal-800' : 'text-slate-400'
                    }`}
                  >
                    {slide.sectionTag}
                  </span>
                </div>

                <div className="mt-3">
                  <div className="text-sm font-bold leading-snug">{slide.title}</div>
                  <p
                    className={`mt-1 text-xs leading-snug line-clamp-2 ${
                      isActive ? 'text-slate-700' : 'text-slate-600'
                    }`}
                  >
                    {slide.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
