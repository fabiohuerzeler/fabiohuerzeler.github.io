import React, { useEffect, useRef, useState } from 'react';
import { FileImage, FileText, FolderOpen, RefreshCw, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { MODULES, MODULE_MAP } from '../data/modules';
import { useSourceViewer } from '../context/SourceViewerContext';
import type { ModuleId } from '../types/platform';
import {
  classifySourceOrigin,
  collectFilesFromDataTransfer,
  formatBytes,
  sortSourcesByPriority,
} from '../utils/pdfSourceStore';

interface ModuleSourcesPanelProps {
  moduleId: ModuleId;
  showModuleSwitcher?: boolean;
  onSelectModule?: (moduleId: ModuleId) => void;
  onOpenSource?: (sourceId: string) => void;
}

export function ModuleSourcesPanel({
  moduleId,
  showModuleSwitcher = false,
  onSelectModule,
  onOpenSource,
}: ModuleSourcesPanelProps) {
  const {
    sourcesByModule,
    indexing,
    uploadError,
    uploadNote,
    clearUploadError,
    uploadFiles,
    removeSource,
    updateKeywords,
    updateSourceRole,
    isAdminSourcesSyncAvailable,
    adminSyncState,
    adminSyncedCount,
    adminSyncError,
    syncAdminSourcesNow,
  } = useSourceViewer();

  const totalLocalSources = Object.values(sourcesByModule).reduce((sum, list) => sum + list.length, 0);

  const mod = MODULE_MAP[moduleId] ?? MODULES[0];
  const moduleSources = sortSourcesByPriority(sourcesByModule[moduleId] ?? []);

  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [editingKeywordsId, setEditingKeywordsId] = useState<string | null>(null);
  const [keywordsDraft, setKeywordsDraft] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const el = folderInputRef.current;
    if (!el) return;
    el.setAttribute('webkitdirectory', '');
    el.setAttribute('directory', '');
  }, []);

  const handleFileChange = async (files: FileList | null) => {
    if (!files || !files.length) return;
    await uploadFiles(moduleId, files, { autoSwitchToViewer: showModuleSwitcher });
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (folderInputRef.current) folderInputRef.current.value = '';
  };

  const handleDropFiles = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingFiles(false);
    const collected = await collectFilesFromDataTransfer(e.dataTransfer);
    if (collected.length) {
      await uploadFiles(moduleId, collected, { autoSwitchToViewer: showModuleSwitcher });
    }
  };

  return (
    <div>
      {showModuleSwitcher && onSelectModule ? (
        <div className="mb-4 flex flex-wrap items-center gap-1 border-b border-slate-200 pb-3">
          {MODULES.map((m) => {
            const count = (sourcesByModule[m.id] ?? []).length;
            const active = m.id === moduleId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  clearUploadError();
                  onSelectModule(m.id);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#005A9C] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                <span aria-hidden="true">{m.emoji}</span>
                <span>{m.shortTitle}</span>
                {count > 0 ? (
                  <span className="font-mono-num text-[11px] opacity-85">({count})</span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDraggingFiles(true);
        }}
        onDragLeave={() => setIsDraggingFiles(false)}
        onDrop={handleDropFiles}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-6 text-center transition-colors ${
          isDraggingFiles
            ? 'border-[#005A9C] bg-[#005A9C]/6'
            : 'border-slate-300 bg-white hover:border-[#005A9C]/60'
        }`}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#005A9C]/10 text-[#005A9C]">
          <Upload className="h-5 w-5" />
        </div>
        <p className="mt-2.5 text-sm font-bold text-slate-900">
          PDFs, Bilder, ganze Ordner oder ZIP-Archive für {mod.title} hochladen
        </p>
        <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500">
          Ziehe Dateien, Ordner oder ZIPs direkt hierher oder wähle sie unten aus. Alles bleibt
          100 % privat und lokal in deinem eigenen Browser gespeichert.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004377] cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Dateien / ZIP wählen</span>
          </button>
          <button
            type="button"
            onClick={() => folderInputRef.current?.click()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] cursor-pointer"
          >
            <FolderOpen className="h-3.5 w-3.5 text-[#005A9C]" />
            <span>Ordner wählen</span>
          </button>
        </div>
      </div>

      {isAdminSourcesSyncAvailable ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#005A9C]/20 bg-[#005A9C]/5 px-3.5 py-2.5 text-xs text-slate-800">
          <div className="flex min-w-0 items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#005A9C]" />
            <span className="truncate">
              <strong className="font-semibold text-[#005A9C]">Nur Admin:</strong>{' '}
              {adminSyncState === 'syncing'
                ? 'Skript-Textindex wird privat für deinen Admin-Workspace synchronisiert…'
                : adminSyncState === 'error'
                  ? adminSyncError || 'Synchronisation fehlgeschlagen.'
                  : `${adminSyncedCount} von ${totalLocalSources} Skripten privat für die Inhaltsprüfung verfügbar (für andere Accounts gesperrt).`}
            </span>
          </div>
          <button
            type="button"
            disabled={adminSyncState === 'syncing'}
            onClick={() => void syncAdminSourcesNow()}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#005A9C]/30 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#005A9C] transition-colors hover:bg-[#005A9C]/10 disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3 w-3 ${adminSyncState === 'syncing' ? 'animate-spin' : ''}`} />
            <span>{adminSyncState === 'syncing' ? 'Synchronisiert…' : 'Jetzt synchronisieren'}</span>
          </button>
        </div>
      ) : null}

      {indexing ? (
        <div className="mt-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-700">
          <div className="flex items-center justify-between gap-2 font-semibold">
            <span className="truncate">
              {indexing.phase === 'unpacking'
                ? indexing.fileName
                : `Datei ${indexing.fileIndex}/${indexing.totalFiles}: ${indexing.fileName}`}
            </span>
            {indexing.phase !== 'unpacking' ? (
              <span className="font-mono-num shrink-0 text-[#005A9C]">
                S. {indexing.currentPage}/{indexing.totalPages}
              </span>
            ) : null}
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full bg-[#005A9C] transition-all duration-150"
              style={{
                width:
                  indexing.phase === 'unpacking'
                    ? '45%'
                    : `${Math.round((indexing.currentPage / Math.max(1, indexing.totalPages)) * 100)}%`,
              }}
            />
          </div>
        </div>
      ) : null}

      {uploadNote ? (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs text-emerald-900">
          <span>{uploadNote}</span>
          <button
            type="button"
            onClick={clearUploadError}
            className="shrink-0 font-semibold underline cursor-pointer"
          >
            OK
          </button>
        </div>
      ) : null}

      {uploadError ? (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-800">
          <span>{uploadError}</span>
          <button
            type="button"
            onClick={clearUploadError}
            className="shrink-0 font-semibold underline cursor-pointer"
          >
            OK
          </button>
        </div>
      ) : null}

      {/* Uploaded Files List */}
      <div className="mt-4">
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <h4 className="text-xs font-bold text-slate-800">
            Hinterlegte Originalquellen für {mod.title}
          </h4>
          <span className="font-mono-num text-[11px] text-slate-500">
            {moduleSources.length} {moduleSources.length === 1 ? 'Datei' : 'Dateien'} ·{' '}
            {formatBytes(moduleSources.reduce((acc, s) => acc + s.sizeBytes, 0))}
          </span>
        </div>

        {moduleSources.length === 0 ? (
          <p className="rounded-xl border border-slate-200 bg-white px-4 py-5 text-center text-xs text-slate-500">
            Für {mod.title} wurden noch keine Dateien hochgeladen. Sobald du hier Skripte, Folien
            oder Grafiken hochlädst, kannst du sie direkt aus jedem Spiel heraus durchsuchen.
          </p>
        ) : (
          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {moduleSources.map((src) => {
              const isPdf = src.mimeType.includes('pdf');
              const isEditing = editingKeywordsId === src.id;
              return (
                <div key={src.id} className="p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-2.5">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#005A9C]">
                        {isPdf ? (
                          <FileText className="h-4 w-4" />
                        ) : (
                          <FileImage className="h-4 w-4" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-xs font-semibold text-slate-900">{src.name}</p>
                        </div>
                        <p className="mt-0.5 font-mono-num text-[11px] text-slate-500">
                          {isPdf
                            ? `${src.pageCount} ${src.pageCount === 1 ? 'Seite' : 'Seiten'}`
                            : 'Bild / Grafik'}{' '}
                          · {formatBytes(src.sizeBytes)}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {(() => {
                        const origin = classifySourceOrigin(src);
                        const nextOrigin = origin === 'skript' ? 'lehrbuch' : 'skript';
                        return (
                          <button
                            type="button"
                            onClick={() => void updateSourceRole(src.id, moduleId, nextOrigin)}
                            title={
                              origin === 'skript'
                                ? 'Als Skript priorisiert (vor Lehrbuch) – klicken zum Umschalten auf Lehrbuch'
                                : 'Als Lehrbuch eingestuft (nach Skript) – klicken zum Umschalten auf Skript'
                            }
                            className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              origin === 'skript'
                                ? 'border-[#005A9C]/30 bg-[#005A9C]/8 text-[#005A9C] hover:bg-[#005A9C]/15'
                                : 'border-slate-200 bg-slate-100 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                            }`}
                          >
                            {origin === 'skript' ? 'Skript' : 'Lehrbuch'}
                          </button>
                        );
                      })()}
                      {onOpenSource ? (
                        <button
                          type="button"
                          onClick={() => onOpenSource(src.id)}
                          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#005A9C] hover:border-[#005A9C] hover:bg-[#005A9C]/5 cursor-pointer"
                        >
                          Öffnen
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => void removeSource(src.id, moduleId)}
                        aria-label={`${src.name} entfernen`}
                        title="Entfernen"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Optional keywords for scanned slides / diagram screenshots */}
                  <div className="mt-2 pl-10">
                    {isEditing ? (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          void updateKeywords(src.id, moduleId, keywordsDraft);
                          setEditingKeywordsId(null);
                        }}
                        className="flex items-center gap-1.5"
                      >
                        <input
                          type="text"
                          value={keywordsDraft}
                          onChange={(e) => setKeywordsDraft(e.target.value)}
                          placeholder="Stichwörter (z. B. SORCK, Ideenflucht, F32)…"
                          className="h-7 flex-1 rounded-md border border-slate-300 px-2 text-[11px] text-slate-900 focus:border-[#005A9C] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="h-7 rounded-md bg-[#005A9C] px-2 text-[11px] font-semibold text-white cursor-pointer"
                        >
                          Speichern
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingKeywordsId(null)}
                          className="h-7 rounded-md px-1.5 text-[11px] text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                          Abbrechen
                        </button>
                      </form>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingKeywordsId(src.id);
                          setKeywordsDraft(src.keywords || '');
                        }}
                        className="text-[11px] text-slate-500 hover:text-[#005A9C] cursor-pointer"
                      >
                        {src.keywords
                          ? `Stichwörter: ${src.keywords} (bearbeiten)`
                          : '+ Stichwörter für Suche hinzufügen'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Hidden shared file & folder inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.zip,application/pdf,application/zip,application/x-zip-compressed,image/png,image/jpeg,image/webp"
        onChange={(e) => void handleFileChange(e.target.files)}
        className="hidden"
      />
      <input
        ref={folderInputRef}
        type="file"
        multiple
        onChange={(e) => void handleFileChange(e.target.files)}
        className="hidden"
      />
    </div>
  );
}
