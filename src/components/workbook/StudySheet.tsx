import { useEffect, useRef } from 'react';
import { AlertTriangle, BookMarked, Check, X } from 'lucide-react';
import type { WorkbookUnit } from '../../types/workbook';

interface StudySheetProps {
  unit: WorkbookUnit;
  highlightedSectionId?: string | null;
}

export function StudySheet({ unit, highlightedSectionId }: StudySheetProps) {
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (highlightedSectionId && sectionRefs.current[highlightedSectionId]) {
      sectionRefs.current[highlightedSectionId]?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [highlightedSectionId]);

  return (
    <div className="rounded-2xl border border-[#E6E1D6] bg-white shadow-xs dark:border-[#283349] dark:bg-[#161D2C]">
      <div className="border-b border-[#E6E1D6] bg-[#FAF8F5]/70 px-5 py-4 rounded-t-2xl dark:border-[#283349] dark:bg-[#121826]">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          <BookMarked className="h-4 w-4" />
          <span>Grammar Study Sheet · Unit {unit.unitNumber}</span>
        </div>
        <h2 className="mt-1 font-serif text-xl font-bold text-[#1B2A4A] dark:text-white">
          {unit.title}
        </h2>
        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{unit.subtitle}</p>
      </div>

      <div className="divide-y divide-[#EFECE4] p-5 space-y-6 dark:divide-[#242E42]">
        {unit.studySections.map((section, idx) => {
          const isHighlighted = highlightedSectionId === section.id;
          return (
            <section
              key={section.id}
              ref={(el) => {
                sectionRefs.current[section.id] = el;
              }}
              className={`${idx > 0 ? 'pt-6' : ''} scroll-mt-20 rounded-xl transition-all ${
                isHighlighted
                  ? 'bg-amber-50/70 p-3 ring-2 ring-amber-400 dark:bg-amber-950/20 dark:ring-amber-500'
                  : ''
              }`}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1B2A4A] text-xs font-bold text-white dark:bg-amber-600">
                  {section.id}
                </span>
                <h3 className="font-serif text-base font-bold text-[#1B2A4A] dark:text-white">
                  {section.title}
                </h3>
              </div>

              <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {section.explanation.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              {/* Examples */}
              <div className="mt-3 space-y-2 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-3.5 dark:border-[#283349] dark:bg-[#0F141F]">
                {section.examples.map((ex, eIdx) => (
                  <div key={eIdx} className="space-y-1 text-sm">
                    <div className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">{ex.english}</p>
                        {ex.note && (
                          <p className="text-xs text-slate-500 dark:text-slate-400">{ex.note}</p>
                        )}
                      </div>
                    </div>
                    {ex.wrong && (
                      <div className="flex items-start gap-2 pl-0.5 text-xs text-rose-700 dark:text-rose-400">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span className="line-through decoration-rose-400/70">{ex.wrong}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Comparison Table */}
              {section.comparisonTable && (
                <div className="mt-3 overflow-hidden rounded-xl border border-[#E6E1D6] dark:border-[#283349]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#1B2A4A] text-white dark:bg-[#23314D]">
                      <tr>
                        <th className="px-3 py-2 font-semibold">{section.comparisonTable.headers[0]}</th>
                        <th className="px-3 py-2 font-semibold">{section.comparisonTable.headers[1]}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6E1D6] bg-white dark:divide-[#283349] dark:bg-[#161D2C]">
                      {section.comparisonTable.rows.map(([left, right], rIdx) => (
                        <tr key={rIdx}>
                          <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">{left}</td>
                          <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{right}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Common Pitfall */}
              {section.pitfallNote && (
                <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <div>
                    <span className="font-bold uppercase tracking-wide">Watch out: </span>
                    {section.pitfallNote}
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
