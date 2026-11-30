import { useCallback, useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  ExternalLink,
  FilePlus2,
  FileSpreadsheet,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Table2,
  Upload,
  X,
} from 'lucide-react';
import {
  clearAccessToken,
  getAccessToken,
  googleSignIn,
  initAuth,
  logout,
} from '../services/googleAuth';
import {
  appendRowsToSheet,
  createSpreadsheetWithData,
  DriveSpreadsheetFile,
  getSpreadsheetMetadata,
  GoogleApiError,
  listUserSpreadsheets,
  overwriteSheetValues,
  readSheetValues,
  SpreadsheetMetadata,
} from '../services/googleSheets';
import {
  buildPresentationExportRows,
  extractSpreadsheetId,
  summarizeSheetColumns,
} from '../utils/sheetsHelpers';
import { ConfirmSheetActionModal, PendingSheetAction } from './ConfirmSheetActionModal';

interface SheetsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SheetsModal({ isOpen, onClose }: SheetsModalProps) {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [spreadsheets, setSpreadsheets] = useState<DriveSpreadsheetFile[]>([]);
  const [isLoadingFiles, setIsLoadingFiles] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [manualUrlOrId, setManualUrlOrId] = useState('');

  const [selectedMeta, setSelectedMeta] = useState<SpreadsheetMetadata | null>(null);
  const [selectedTabTitle, setSelectedTabTitle] = useState<string>('');
  const [sheetValues, setSheetValues] = useState<string[][]>([]);
  const [isLoadingSheet, setIsLoadingSheet] = useState(false);

  const [exportDataset, setExportDataset] = useState<'exercice_slide4' | 'simulation_slide3'>(
    'exercice_slide4'
  );
  const [newSheetTitle, setNewSheetTitle] = useState(
    'Régression Logistique Multinomiale — Données'
  );
  const [pendingAction, setPendingAction] = useState<PendingSheetAction | null>(null);
  const [isSubmittingWrite, setIsSubmittingWrite] = useState(false);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleApiError = useCallback((err: unknown, fallbackMessage: string) => {
    if (err instanceof GoogleApiError && err.status === 401) {
      clearAccessToken();
      setNeedsAuth(true);
      setErrorMessage(
        'Votre session Google a expiré. Veuillez vous reconnecter avec Google.'
      );
      return;
    }
    const msg = err instanceof Error ? err.message : fallbackMessage;
    setErrorMessage(msg || fallbackMessage);
  }, []);

  const loadFiles = useCallback(
    async (tokenOverride?: string) => {
      const token = tokenOverride ?? (await getAccessToken());
      if (!token) {
        setNeedsAuth(true);
        return;
      }

      setIsLoadingFiles(true);
      setErrorMessage(null);
      try {
        const files = await listUserSpreadsheets(token);
        setSpreadsheets(files);
      } catch (err) {
        handleApiError(err, 'Impossible de lister vos classeurs Google Sheets.');
      } finally {
        setIsLoadingFiles(false);
      }
    },
    [handleApiError]
  );

  const loadTabValues = useCallback(
    async (spreadsheetId: string, tabTitle: string, tokenOverride?: string) => {
      const token = tokenOverride ?? (await getAccessToken());
      if (!token) {
        setNeedsAuth(true);
        return;
      }

      setIsLoadingSheet(true);
      setErrorMessage(null);
      try {
        const values = await readSheetValues(token, spreadsheetId, tabTitle);
        setSheetValues(values);
      } catch (err) {
        handleApiError(err, "Impossible de lire les données de l'onglet sélectionné.");
      } finally {
        setIsLoadingSheet(false);
      }
    },
    [handleApiError]
  );

  const openSpreadsheetById = useCallback(
    async (spreadsheetId: string, tokenOverride?: string) => {
      const token = tokenOverride ?? (await getAccessToken());
      if (!token) {
        setNeedsAuth(true);
        return;
      }

      setIsLoadingSheet(true);
      setErrorMessage(null);
      setStatusMessage(null);
      try {
        const metadata = await getSpreadsheetMetadata(token, spreadsheetId);
        setSelectedMeta(metadata);
        const firstTab = metadata.sheets[0]?.title ?? '';
        setSelectedTabTitle(firstTab);
        if (firstTab) {
          const values = await readSheetValues(token, metadata.spreadsheetId, firstTab);
          setSheetValues(values);
        } else {
          setSheetValues([]);
        }
      } catch (err) {
        handleApiError(err, 'Impossible de charger les métadonnées de ce classeur.');
      } finally {
        setIsLoadingSheet(false);
      }
    },
    [handleApiError]
  );

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, token) => {
        setUser(signedInUser);
        setNeedsAuth(false);
        void loadFiles(token);
      },
      () => {
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, [loadFiles]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const result = await googleSignIn();
      setUser(result.user);
      setNeedsAuth(false);
      await loadFiles(result.accessToken);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Échec de la connexion avec Google.';
      setErrorMessage(msg);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setNeedsAuth(true);
    setSpreadsheets([]);
    setSelectedMeta(null);
    setSelectedTabTitle('');
    setSheetValues([]);
    setStatusMessage(null);
    setErrorMessage(null);
  };

  const handleManualOpen = () => {
    const extracted = extractSpreadsheetId(manualUrlOrId);
    if (!extracted) {
      setErrorMessage('Veuillez coller une URL ou un identifiant Google Sheets valide.');
      return;
    }
    void openSpreadsheetById(extracted);
  };

  const handleTabChange = (newTab: string) => {
    setSelectedTabTitle(newTab);
    if (selectedMeta) {
      void loadTabValues(selectedMeta.spreadsheetId, newTab);
    }
  };

  const requestCreateSpreadsheet = () => {
    const trimmedTitle = newSheetTitle.trim() || 'Régression Logistique Multinomiale';
    const rows = buildPresentationExportRows(exportDataset);
    const tabName =
      exportDataset === 'exercice_slide4' ? 'Exercice Slide 4' : 'Simulation Slide 3';

    setPendingAction({
      kind: 'create',
      title: 'Créer un nouveau Google Sheet',
      description:
        'Un nouveau classeur Google Sheets va être créé dans votre Drive et rempli avec les données du modèle.',
      targetSpreadsheetName: trimmedTitle,
      targetSheetTab: tabName,
      rowCount: rows.length,
      previewHeaders: rows[0] ?? [],
      onConfirm: async () => {
        const token = await getAccessToken();
        if (!token) {
          setNeedsAuth(true);
          setPendingAction(null);
          return;
        }
        setIsSubmittingWrite(true);
        setErrorMessage(null);
        try {
          const created = await createSpreadsheetWithData(
            token,
            trimmedTitle,
            tabName,
            rows
          );
          setPendingAction(null);
          setStatusMessage(`Classeur « ${created.title} » créé avec ${rows.length} lignes.`);
          await loadFiles(token);
          await openSpreadsheetById(created.spreadsheetId, token);
        } catch (err) {
          setPendingAction(null);
          handleApiError(err, 'Erreur lors de la création du classeur.');
        } finally {
          setIsSubmittingWrite(false);
        }
      },
    });
  };

  const requestWriteToExisting = (mode: 'append' | 'overwrite') => {
    if (!selectedMeta || !selectedTabTitle) return;
    const allRows = buildPresentationExportRows(exportDataset);
    // When appending, omit the header row if the sheet already has rows
    const rowsToWrite =
      mode === 'append' && sheetValues.length > 0 ? allRows.slice(1) : allRows;

    setPendingAction({
      kind: mode,
      title:
        mode === 'overwrite'
          ? "Remplacer le contenu de l'onglet"
          : "Ajouter des lignes à l'onglet",
      description:
        mode === 'overwrite'
          ? `Les cellules à partir de A1 dans l'onglet « ${selectedTabTitle} » seront écrasées par les données de la présentation.`
          : `${rowsToWrite.length} ligne(s) seront ajoutées à la suite de l'onglet « ${selectedTabTitle} ».`,
      targetSpreadsheetName: selectedMeta.title,
      targetSheetTab: selectedTabTitle,
      rowCount: rowsToWrite.length,
      previewHeaders: allRows[0] ?? [],
      onConfirm: async () => {
        const token = await getAccessToken();
        if (!token) {
          setNeedsAuth(true);
          setPendingAction(null);
          return;
        }
        setIsSubmittingWrite(true);
        setErrorMessage(null);
        try {
          if (mode === 'overwrite') {
            await overwriteSheetValues(
              token,
              selectedMeta.spreadsheetId,
              selectedTabTitle,
              rowsToWrite
            );
            setStatusMessage(
              `Onglet « ${selectedTabTitle} » mis à jour (${rowsToWrite.length} lignes écrites).`
            );
          } else {
            await appendRowsToSheet(
              token,
              selectedMeta.spreadsheetId,
              selectedTabTitle,
              rowsToWrite
            );
            setStatusMessage(
              `${rowsToWrite.length} ligne(s) ajoutée(s) à « ${selectedTabTitle} ».`
            );
          }
          setPendingAction(null);
          await loadTabValues(selectedMeta.spreadsheetId, selectedTabTitle, token);
        } catch (err) {
          setPendingAction(null);
          handleApiError(err, "Erreur lors de l'écriture dans Google Sheets.");
        } finally {
          setIsSubmittingWrite(false);
        }
      },
    });
  };

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return spreadsheets;
    return spreadsheets.filter((f) => f.name.toLowerCase().includes(q));
  }, [spreadsheets, searchQuery]);

  const sheetSummary = useMemo(() => summarizeSheetColumns(sheetValues), [sheetValues]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheets-dialog-title"
        className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 sm:p-6 backdrop-blur-xs"
        onClick={onClose}
      >
        <div
          className="w-full max-w-6xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-white shrink-0">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="sheets-dialog-title" className="text-lg font-bold text-navy-900">
                  Google Sheets · Données &amp; Export
                </h2>
                <p className="text-xs text-slate-500">
                  Lire vos classeurs et exporter les scénarios de régression logistique multinomiale
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!needsAuth && user && (
                <div className="hidden sm:flex items-center gap-2 rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 text-xs">
                  <span className="text-slate-600 truncate max-w-[180px]">
                    {user.email ?? user.displayName}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="inline-flex items-center gap-1 font-semibold text-navy-900 hover:text-teal-700 cursor-pointer"
                    title="Se déconnecter"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer Google Sheets"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy-900 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Alerts */}
          {(errorMessage || statusMessage) && (
            <div className="px-6 pt-3 shrink-0 space-y-2">
              {errorMessage && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-800 flex items-center justify-between gap-2">
                  <span>{errorMessage}</span>
                  <button
                    type="button"
                    onClick={() => setErrorMessage(null)}
                    className="font-semibold hover:underline cursor-pointer"
                  >
                    Fermer
                  </button>
                </div>
              )}
              {statusMessage && (
                <div className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-2.5 text-xs text-teal-900 flex items-center justify-between gap-2">
                  <span>{statusMessage}</span>
                  <button
                    type="button"
                    onClick={() => setStatusMessage(null)}
                    className="font-semibold hover:underline cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Body */}
          {needsAuth ? (
            <div className="flex-1 p-8 sm:p-12 flex flex-col items-center justify-center text-center space-y-5 overflow-y-auto">
              <div className="h-14 w-14 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700">
                <FileSpreadsheet className="h-7 w-7" aria-hidden="true" />
              </div>

              <div className="max-w-md space-y-2">
                <h3 className="text-lg font-bold text-navy-900">
                  Connectez votre compte Google
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Autorisez l&apos;accès en lecture et écriture à vos classeurs Google Sheets pour
                  explorer vos variables catégorielles ou exporter les calculs de probabilité de la
                  présentation.
                </p>
              </div>

              <button
                type="button"
                className="gsi-material-button"
                onClick={() => void handleLogin()}
                disabled={isLoggingIn}
              >
                <div className="gsi-material-button-state" />
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      style={{ display: 'block' }}
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                      <path fill="none" d="M0 0h48v48H0z" />
                    </svg>
                  </div>
                  <span className="gsi-material-button-contents">
                    {isLoggingIn ? 'Connexion en cours...' : 'Sign in with Google'}
                  </span>
                  <span style={{ display: 'none' }}>Sign in with Google</span>
                </div>
              </button>
            </div>
          ) : (
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-y-auto lg:overflow-hidden">
              {/* Left Sidebar: Browse Drive Sheets + Export Controls */}
              <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 p-5 flex flex-col gap-5 overflow-y-auto bg-slate-50/60">
                {/* Create / Export section */}
                <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-navy-900">
                    <Upload className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <span>Exporter les scénarios du cours</span>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="export-dataset-select"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Jeu de données à exporter
                    </label>
                    <select
                      id="export-dataset-select"
                      value={exportDataset}
                      onChange={(e) =>
                        setExportDataset(
                          e.target.value as 'exercice_slide4' | 'simulation_slide3'
                        )
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-navy-900 focus:outline-none focus:border-teal-600"
                    >
                      <option value="exercice_slide4">
                        Diapo 4 · Exercice (Bus / Vélo / Voiture)
                      </option>
                      <option value="simulation_slide3">
                        Diapo 3 · Scénarios (Bus / Taxi / Voiture)
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="new-sheet-title"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Nom du nouveau classeur
                    </label>
                    <input
                      id="new-sheet-title"
                      type="text"
                      value={newSheetTitle}
                      onChange={(e) => setNewSheetTitle(e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-navy-900 focus:outline-none focus:border-teal-600"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={requestCreateSpreadsheet}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer"
                  >
                    <FilePlus2 className="h-4 w-4" aria-hidden="true" />
                    <span>Créer un Google Sheet</span>
                  </button>
                </div>

                {/* Open by URL/ID */}
                <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2.5">
                  <label
                    htmlFor="manual-sheet-id"
                    className="block text-xs font-bold text-navy-900"
                  >
                    Ouvrir par URL ou ID
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="manual-sheet-id"
                      type="text"
                      placeholder="https://docs.google.com/spreadsheets/d/..."
                      value={manualUrlOrId}
                      onChange={(e) => setManualUrlOrId(e.target.value)}
                      className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-navy-900 focus:outline-none focus:border-teal-600"
                    />
                    <button
                      type="button"
                      onClick={handleManualOpen}
                      className="rounded-lg bg-navy-900 px-3 py-2 text-xs font-semibold text-white hover:bg-navy-800 transition-colors cursor-pointer shrink-0"
                    >
                      Ouvrir
                    </button>
                  </div>
                </div>

                {/* Drive Spreadsheet List */}
                <div className="flex-1 flex flex-col min-h-[200px] rounded-xl bg-white border border-slate-200 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-navy-900">
                      Vos classeurs Drive ({filteredFiles.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => void loadFiles()}
                      disabled={isLoadingFiles}
                      aria-label="Actualiser la liste des classeurs"
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3 w-3 ${isLoadingFiles ? 'animate-spin' : ''}`}
                        aria-hidden="true"
                      />
                      <span>Actualiser</span>
                    </button>
                  </div>

                  <div className="relative">
                    <Search
                      className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filtrer vos feuilles..."
                      aria-label="Filtrer vos feuilles Google Sheets"
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 py-1.5 text-xs text-navy-900 focus:outline-none focus:bg-white focus:border-teal-600"
                    />
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 max-h-56">
                    {isLoadingFiles ? (
                      <p className="text-xs text-slate-500 py-4 text-center">
                        Chargement des classeurs...
                      </p>
                    ) : filteredFiles.length === 0 ? (
                      <p className="text-xs text-slate-500 py-4 text-center">
                        Aucun classeur trouvé dans votre Google Drive.
                      </p>
                    ) : (
                      filteredFiles.map((file) => {
                        const isSelected = selectedMeta?.spreadsheetId === file.id;
                        return (
                          <button
                            key={file.id}
                            type="button"
                            onClick={() => void openSpreadsheetById(file.id)}
                            className={`w-full text-left rounded-lg border px-3 py-2 text-xs transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-teal-50 border-teal-400 text-navy-900 font-semibold'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <div className="truncate">{file.name}</div>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              </aside>

              {/* Right Main Panel: Sheet Tabs, Values Preview & Categorical Summary */}
              <section className="lg:col-span-8 p-5 sm:p-6 flex flex-col gap-4 overflow-y-auto bg-white">
                {!selectedMeta ? (
                  <div className="flex-1 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-8 flex flex-col items-center justify-center text-center space-y-2">
                    <Table2 className="h-8 w-8 text-slate-400" aria-hidden="true" />
                    <p className="text-sm font-semibold text-navy-900">
                      Sélectionnez un classeur à gauche ou créez-en un nouveau
                    </p>
                    <p className="text-xs text-slate-500 max-w-md">
                      Vous pourrez choisir l&apos;onglet exact à lire, inspecter la distribution des
                      catégories et écrire les résultats des simulations.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Selected Sheet Toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-navy-900 truncate">
                            {selectedMeta.title}
                          </h3>
                          {selectedMeta.spreadsheetUrl && (
                            <a
                              href={selectedMeta.spreadsheetUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline shrink-0"
                            >
                              <span>Ouvrir</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 font-mono truncate">
                          ID : {selectedMeta.spreadsheetId}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label
                          htmlFor="sheet-tab-select"
                          className="text-xs font-medium text-slate-600"
                        >
                          Onglet :
                        </label>
                        <select
                          id="sheet-tab-select"
                          value={selectedTabTitle}
                          onChange={(e) => handleTabChange(e.target.value)}
                          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 focus:outline-none focus:border-teal-600"
                        >
                          {selectedMeta.sheets.map((tab) => (
                            <option key={tab.sheetId} value={tab.title}>
                              {tab.title}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => requestWriteToExisting('append')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                          <span>Ajouter scénarios</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => requestWriteToExisting('overwrite')}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                        >
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Écrire (A1)</span>
                        </button>
                      </div>
                    </div>

                    {/* Categorical Summary Strip */}
                    {sheetSummary.columns.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {sheetSummary.columns.slice(0, 3).map((col) => (
                          <div
                            key={col.header}
                            className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1"
                          >
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-navy-900 truncate">
                                {col.header}
                              </span>
                              <span className="font-mono text-[11px] text-teal-700 shrink-0">
                                {col.distinctValuesCount} modalité(s)
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 truncate">
                              {col.topCategories
                                .map((c) => `${c.value} (${c.count})`)
                                .join(' · ') || 'Aucune valeur'}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Sheet Values Table */}
                    <div className="flex-1 overflow-auto rounded-xl border border-slate-200">
                      {isLoadingSheet ? (
                        <div className="p-8 text-center text-xs text-slate-500">
                          Lecture des cellules de « {selectedTabTitle} »...
                        </div>
                      ) : sheetValues.length === 0 ? (
                        <div className="p-8 text-center text-xs text-slate-500">
                          Cet onglet est actuellement vide. Utilisez « Écrire (A1) » pour y exporter
                          les données de la présentation.
                        </div>
                      ) : (
                        <table className="w-full text-left text-xs border-collapse">
                          <thead className="bg-slate-50 border-b border-slate-200 sticky top-0">
                            <tr>
                              {sheetSummary.headers.map((header, idx) => (
                                <th
                                  key={`${header}-${idx}`}
                                  className="px-3.5 py-2.5 font-semibold text-navy-900 whitespace-nowrap"
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {sheetValues.slice(1, 51).map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-slate-50/70">
                                {sheetSummary.headers.map((_, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className="px-3.5 py-2 text-slate-700 whitespace-nowrap font-mono text-[11px]"
                                  >
                                    {row[cIdx] ?? ''}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </>
                )}
              </section>
            </div>
          )}
        </div>
      </div>

      <ConfirmSheetActionModal
        action={pendingAction}
        isSubmitting={isSubmittingWrite}
        onCancel={() => {
          if (!isSubmittingWrite) setPendingAction(null);
        }}
      />
    </>
  );
}
