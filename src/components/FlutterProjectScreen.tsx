import { useMemo, useState } from 'react';
import JSZip from 'jszip';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  FileCode2,
  FolderArchive,
  Smartphone,
} from 'lucide-react';
import { FLUTTER_CORE_FILES, FlutterSourceFile } from '../flutter/flutterCoreFiles';
import { FLUTTER_UI_FILES } from '../flutter/flutterUiFiles';

interface FlutterProjectScreenProps {
  onBack: () => void;
  onNotify: (message: string) => void;
}

const ALL_FLUTTER_FILES: FlutterSourceFile[] = [
  ...FLUTTER_CORE_FILES,
  ...FLUTTER_UI_FILES,
];

const GROUPS: FlutterSourceFile['group'][] = [
  'Project',
  'Theme & Entry',
  'Models',
  'Database',
  'Services',
  'Widgets',
  'Screens',
  'Tests',
];

export function FlutterProjectScreen({ onBack, onNotify }: FlutterProjectScreenProps) {
  const [selectedPath, setSelectedPath] = useState(ALL_FLUTTER_FILES[0].path);
  const [copied, setCopied] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);

  const activeFile = useMemo(
    () => ALL_FLUTTER_FILES.find((f) => f.path === selectedPath) ?? ALL_FLUTTER_FILES[0],
    [selectedPath]
  );

  const grouped = useMemo(() => {
    return GROUPS.map((group) => ({
      group,
      files: ALL_FLUTTER_FILES.filter((f) => f.group === group),
    })).filter((entry) => entry.files.length > 0);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      onNotify(`Copied ${activeFile.path} to clipboard.`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify('Unable to copy automatically — select text inside the viewer.');
    }
  };

  const handleDownloadSingle = () => {
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeFile.path.split('/').pop() ?? 'file.dart';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    try {
      const zip = new JSZip();
      const root = zip.folder('library_management_system');
      if (root) {
        for (const file of ALL_FLUTTER_FILES) {
          root.file(file.path, file.content);
        }
        root.file('assets/images/.gitkeep', '');
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'library_management_system_flutter.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      onNotify('Downloaded complete Flutter project ZIP.');
    } catch {
      onNotify('Failed to generate ZIP archive.');
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div className="space-y-6 animate-soft-enter">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to More"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#263238] shadow-sm hover:bg-[#EAE7DF] cursor-pointer"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-[#263238]">
              Flutter & Dart SQLite Project
            </h1>
            <p className="text-xs text-[#263238]/60 tabular-nums">
              {ALL_FLUTTER_FILES.length} source files ready for Android Studio & VS Code
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={downloadingZip}
          onClick={handleDownloadZip}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#263B55] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D2E42] whitespace-nowrap cursor-pointer"
        >
          <FolderArchive className="h-4 w-4 text-[#D4A373]" />
          {downloadingZip ? 'Preparing ZIP...' : 'Download Full Flutter ZIP'}
        </button>
      </div>

      {/* Build & APK Guide */}
      <div className="rounded-2xl bg-white p-5 shadow-[0_1px_3px_rgba(38,59,85,0.06)]">
        <div className="flex items-center gap-2.5">
          <Smartphone className="h-4 w-4 text-[#52796F]" />
          <h2 className="font-display text-base font-semibold text-[#263238]">
            Quick Android Setup & APK Build Steps
          </h2>
        </div>
        <ol className="mt-3 grid gap-3 text-xs leading-relaxed text-[#263238]/75 sm:grid-cols-2 lg:grid-cols-4">
          <li className="rounded-xl bg-[#F6F5F1] p-3">
            <strong className="text-[#263B55]">1. Unzip & Scaffold</strong>
            <p className="mt-1 font-mono text-[11px]">flutter create . --org com.virtualworks.library</p>
          </li>
          <li className="rounded-xl bg-[#F6F5F1] p-3">
            <strong className="text-[#263B55]">2. Install Packages</strong>
            <p className="mt-1 font-mono text-[11px]">flutter pub get</p>
          </li>
          <li className="rounded-xl bg-[#F6F5F1] p-3">
            <strong className="text-[#263B55]">3. Run Tests & App</strong>
            <p className="mt-1 font-mono text-[11px]">flutter test && flutter run</p>
          </li>
          <li className="rounded-xl bg-[#F6F5F1] p-3">
            <strong className="text-[#263B55]">4. Build Release APK</strong>
            <p className="mt-1 font-mono text-[11px]">flutter build apk --release</p>
          </li>
        </ol>
      </div>

      {/* File Explorer + Code Viewer */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Tree */}
        <aside className="max-h-[540px] overflow-y-auto rounded-2xl bg-white p-3 shadow-[0_1px_3px_rgba(38,59,85,0.06)] lg:col-span-4">
          <div className="space-y-4">
            {grouped.map(({ group, files }) => (
              <div key={group}>
                <p className="px-2.5 text-[11px] font-semibold text-[#263238]/50">
                  {group}
                </p>
                <div className="mt-1 space-y-0.5">
                  {files.map((file) => {
                    const active = file.path === selectedPath;
                    const fileName = file.path.split('/').pop() ?? file.path;
                    return (
                      <button
                        key={file.path}
                        type="button"
                        onClick={() => setSelectedPath(file.path)}
                        className={`flex min-h-[38px] w-full items-center gap-2 rounded-xl px-2.5 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#263B55] font-semibold text-white'
                            : 'text-[#263238]/75 hover:bg-[#F6F5F1]'
                        }`}
                      >
                        <FileCode2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-[#D4A373]' : 'text-[#52796F]'
                          }`}
                        />
                        <span className="truncate font-mono">{fileName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Viewer */}
        <section className="flex max-h-[540px] flex-col overflow-hidden rounded-2xl bg-[#1E2B3C] text-[#F6F5F1] shadow-sm lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
            <span className="truncate font-mono text-xs text-[#D4A373]">
              library_management_system/{activeFile.path}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#5EE3AD]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={handleDownloadSingle}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-white/10 px-3 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </button>
            </div>
          </div>

          <pre className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-[#E9EEF4]">
            <code>{activeFile.content}</code>
          </pre>
        </section>
      </div>
    </div>
  );
}
