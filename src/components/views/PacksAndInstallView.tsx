import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileJson,
  Laptop,
  PackagePlus,
  Smartphone,
  Trash2,
  Upload,
} from 'lucide-react';
import { createSamplePackTemplate, validateWorkbookPack } from '../../engine/packValidator';
import { useWorkbook } from '../../context/WorkbookContext';
import type { WorkbookBackupData } from '../../types/workbook';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PacksAndInstallView() {
  const { customPacks, addCustomPack, removeCustomPack, exportBackup, restoreBackup, resetEverything } =
    useWorkbook();

  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [statusBanner, setStatusBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const triggerPwaInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setStatusBanner({ type: 'ok', text: 'App installed locally for offline use!' });
    }
    setInstallPrompt(null);
  };

  const downloadJson = (filename: string, payload: unknown) => {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePackUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      const result = validateWorkbookPack(parsed);
      if (!result.valid) {
        setStatusBanner({
          type: 'err',
          text: `Pack validation failed: ${result.errors.slice(0, 3).join(' ')}`,
        });
        return;
      }
      await addCustomPack(result.pack);
      setStatusBanner({
        type: 'ok',
        text: `Imported pack "${result.pack.title}" (${result.pack.units.length} unit${result.pack.units.length === 1 ? '' : 's'}).`,
      });
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Could not parse JSON pack file.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const handleBackupExport = async () => {
    const data = await exportBackup();
    const dateStamp = new Date().toISOString().slice(0, 10);
    downloadJson(`workbook-backup-${dateStamp}.json`, data);
    setStatusBanner({ type: 'ok', text: 'Exported local progress & packs backup.' });
  };

  const handleBackupRestore = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text) as WorkbookBackupData;
      await restoreBackup(data);
      setStatusBanner({ type: 'ok', text: 'Progress backup restored cleanly.' });
    } catch (err) {
      setStatusBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Invalid backup JSON file.',
      });
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {statusBanner && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-semibold ${
            statusBanner.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
          }`}
        >
          {statusBanner.text}
        </div>
      )}

      {/* Local Installation Guide */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1B2A4A] dark:text-white">
              Install Locally (Web & Mobile Offline PWA)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              All 64 atomic units, grading rules, and your IndexedDB progress are cached offline with zero cloud dependencies.
            </p>
          </div>
          {installPrompt && (
            <button
              type="button"
              onClick={triggerPwaInstall}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1B2A4A] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#273B66] dark:bg-amber-600"
            >
              <Download className="h-4 w-4" />
              Install App Now
            </button>
          )}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-4 dark:border-[#283349] dark:bg-[#0F141F]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1B2A4A] dark:text-white">
              <Laptop className="h-4 w-4 text-amber-600" />
              Desktop (macOS / Windows / Linux)
            </div>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                Run <code className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono dark:bg-slate-800">npm run start:local</code> in the project folder.
              </li>
              <li>
                Open <code className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono dark:bg-slate-800">http://localhost:4173</code> in Chrome, Edge, or Safari.
              </li>
              <li>Click the <strong>Install App</strong> icon in the address bar (or Safari → <em>Add to Dock</em>) to run it as a standalone offline desktop app.</li>
            </ol>
          </div>

          <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-4 dark:border-[#283349] dark:bg-[#0F141F]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1B2A4A] dark:text-white">
              <Smartphone className="h-4 w-4 text-amber-600" />
              Mobile (iPhone / Android over Wi-Fi)
            </div>
            <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <li>
                Run <code className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono dark:bg-slate-800">npm run start:lan</code> on your computer and note the local Network IP URL (e.g. <code className="font-mono">http://192.168.x.x:4173</code>).
              </li>
              <li>Open that URL on your phone while on the same Wi-Fi network.</li>
              <li>
                Tap <strong>Share → Add to Home Screen</strong> (iOS Safari) or <strong>Install App</strong> (Android Chrome). Once cached, it works 100% offline.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Custom JSON Exercise Packs */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1B2A4A] dark:text-white">
              Custom Exercise Packs (JSON)
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Expand your workbook anytime by importing custom B1–C2 unit packs in JSON format.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => downloadJson('sample-workbook-pack.json', createSamplePackTemplate())}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200"
            >
              <FileJson className="h-4 w-4" />
              Download Sample Pack
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1B2A4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#273B66] dark:bg-amber-600">
              <PackagePlus className="h-4 w-4" />
              Import JSON Pack
              <input type="file" accept=".json,application/json" onChange={handlePackUpload} className="hidden" />
            </label>
          </div>
        </div>

        {customPacks.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed border-[#E6E1D6] bg-[#FAF8F5]/60 p-4 text-xs text-slate-500 dark:border-[#283349] dark:bg-[#0F141F]/60 dark:text-slate-400">
            No custom packs imported yet. Download the sample template above to author your own lessons and drills.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {customPacks.map((pack) => (
              <div
                key={pack.packId}
                className="flex items-center justify-between rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-4 py-3 dark:border-[#283349] dark:bg-[#0F141F]"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span className="text-sm font-bold text-[#1B2A4A] dark:text-white">{pack.title}</span>
                    <span className="text-xs text-slate-400">v{pack.version}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    {pack.description} ({pack.units.length} unit{pack.units.length === 1 ? '' : 's'})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void removeCustomPack(pack.packId)}
                  className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                  aria-label={`Remove pack ${pack.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Progress Backup & Restore */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
        <h2 className="font-serif text-xl font-bold text-[#1B2A4A] dark:text-white">
          Progress Backup & Data Management
        </h2>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Sync progress between your laptop and phone by exporting a portable JSON snapshot.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleBackupExport}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1B2A4A] hover:bg-slate-100 dark:border-[#283349] dark:bg-[#0F141F] dark:text-amber-300"
          >
            <Download className="h-4 w-4" />
            Export Progress Backup
          </button>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200">
            <Upload className="h-4 w-4" />
            Restore Backup JSON
            <input type="file" accept=".json,application/json" onChange={handleBackupRestore} className="hidden" />
          </label>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="ml-auto text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
            >
              Reset all local progress
            </button>
          ) : (
            <div className="ml-auto flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-600">Erase everything?</span>
              <button
                type="button"
                onClick={async () => {
                  await resetEverything();
                  setConfirmReset(false);
                  setStatusBanner({ type: 'ok', text: 'All local progress and custom packs cleared.' });
                }}
                className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-bold text-white"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[#E6E1D6] px-2.5 py-1 text-xs font-medium"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Independent Educational Disclaimer */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-[#FAF8F5] p-4 text-[11px] leading-relaxed text-slate-500 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-400">
        <p className="font-semibold text-slate-600 dark:text-slate-300">
          Independent Open-Source Educational Project
        </p>
        <p className="mt-1">
          Released under the MIT License. All 64 grammar study sheets and 768 exercises are original content.
          CEFR levels (B1–C2) reference the Common European Framework of Reference for Languages developed by
          the Council of Europe. This project is not affiliated with, endorsed by, or sponsored by Cambridge
          University Press &amp; Assessment or the Council of Europe; any exam names (such as B2 First / FCE,
          C1 Advanced / CAE, or C2 Proficiency / CPE) are trademarks of their respective owners referenced
          solely to indicate target proficiency level.
        </p>
      </section>
    </div>
  );
}
