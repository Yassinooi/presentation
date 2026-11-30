import type { ReactNode } from 'react';

interface SlideShellProps {
  slideNumber: number;
  sectionTag: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function SlideShell({
  slideNumber,
  sectionTag,
  title,
  subtitle,
  children,
}: SlideShellProps) {
  return (
    <section
      aria-label={`Diapositive ${slideNumber} : ${title}`}
      className="h-full w-full rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col overflow-hidden"
    >
      {/* Clean academic slide header */}
      <header className="shrink-0 bg-white border-b border-slate-200 px-6 sm:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-teal-700">
            <span className="font-mono tabular-nums">
              {String(slideNumber).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{sectionTag}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900 [text-wrap:balance]">
            {title}
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-500 max-w-md sm:text-right leading-snug">
          {subtitle}
        </p>
      </header>

      {/* Main content area */}
      <div className="flex-1 min-h-0 p-5 sm:p-6 lg:p-7 overflow-y-auto lg:overflow-hidden">
        {children}
      </div>
    </section>
  );
}
