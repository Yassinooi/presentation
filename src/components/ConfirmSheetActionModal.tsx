import { AlertTriangle, X } from 'lucide-react';

export interface PendingSheetAction {
  kind: 'create' | 'append' | 'overwrite';
  title: string;
  description: string;
  targetSpreadsheetName: string;
  targetSheetTab: string;
  rowCount: number;
  previewHeaders: string[];
  onConfirm: () => Promise<void>;
}

interface ConfirmSheetActionModalProps {
  action: PendingSheetAction | null;
  isSubmitting: boolean;
  onCancel: () => void;
}

export function ConfirmSheetActionModal({
  action,
  isSubmitting,
  onCancel,
}: ConfirmSheetActionModalProps) {
  if (!action) return null;

  const isOverwrite = action.kind === 'overwrite';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/50 backdrop-blur-xs p-4"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-sheet-action-title"
      aria-describedby="confirm-sheet-action-desc"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div
              className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${
                isOverwrite ? 'bg-amber-100 text-amber-700' : 'bg-teal-100 text-teal-700'
              }`}
            >
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="confirm-sheet-action-title"
                className="text-sm font-bold text-navy-900"
              >
                {action.title}
              </h3>
              <p className="text-xs text-slate-500">Confirmation requise avant écriture</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            aria-label="Fermer la confirmation"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-navy-900 transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div id="confirm-sheet-action-desc" className="p-5 space-y-3 text-xs text-slate-700">
          <p className="leading-relaxed text-navy-900">{action.description}</p>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 space-y-1.5">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Classeur cible :</span>
              <span className="font-semibold text-navy-900 text-right truncate">
                {action.targetSpreadsheetName}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Onglet :</span>
              <span className="font-mono font-semibold text-teal-700">
                {action.targetSheetTab}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">Volume :</span>
              <span className="font-mono font-semibold text-navy-900 tabular-nums">
                {action.rowCount} ligne(s)
              </span>
            </div>
            {action.previewHeaders.length > 0 && (
              <div className="pt-1 border-t border-slate-200 text-[11px] text-slate-500">
                Colonnes : {action.previewHeaders.join(' · ')}
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={() => void action.onConfirm()}
            disabled={isSubmitting}
            className={`rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer disabled:opacity-50 ${
              isOverwrite
                ? 'bg-amber-600 hover:bg-amber-700'
                : 'bg-teal-600 hover:bg-teal-700'
            }`}
          >
            {isSubmitting ? 'Enregistrement...' : 'Confirmer'}
          </button>
        </div>
      </div>
    </div>
  );
}
