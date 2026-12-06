import React, {useEffect, useRef, useState} from 'react';
import {
  Download,
  Eye,
  FilePenLine,
  FileText,
  LayoutTemplate,
  Printer,
  RotateCcw,
  Smartphone,
  WifiOff,
} from 'lucide-react';
import {BioDataDocument} from './components/BioDataDocument';
import {BioDataForm} from './components/BioDataForm';
import {FormatSelector} from './components/FormatSelector';
import {PWAInstallButton} from './components/PWAInstallButton';
import {EMPTY_BIODATA, FORMAT_OPTIONS, SAMPLE_BIODATA} from './data/defaultBioData';
import {useOnlineStatus} from './hooks/useOnlineStatus';
import {usePWAInstall} from './hooks/usePWAInstall';
import {BioData, BioDataFormat} from './types/biodata';
import {exportBioDataToPdf} from './utils/pdfExport';

type MobileTab = 'details' | 'format' | 'preview' | 'export';

const STORAGE_KEY_DATA = 'foliodraft_biodata_v1';
const STORAGE_KEY_FORMAT = 'foliodraft_format_v1';

const TAB_ITEMS: {id: MobileTab; label: string; icon: React.ComponentType<{className?: string}>}[] = [
  {id: 'details', label: 'Details', icon: FilePenLine},
  {id: 'format', label: 'Format', icon: LayoutTemplate},
  {id: 'preview', label: 'Preview', icon: Eye},
  {id: 'export', label: 'Export', icon: Download},
];

function loadInitialBioData(): BioData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_DATA);
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<BioData>;
      return {
        ...SAMPLE_BIODATA,
        ...parsed,
        education: Array.isArray(parsed.education) ? parsed.education : SAMPLE_BIODATA.education,
        technical: Array.isArray(parsed.technical) ? parsed.technical : SAMPLE_BIODATA.technical,
        experience: Array.isArray(parsed.experience)
          ? parsed.experience
          : SAMPLE_BIODATA.experience,
      };
    }
  } catch {
    // Fallback cleanly to sample data
  }
  return SAMPLE_BIODATA;
}

function loadInitialFormat(): BioDataFormat {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_FORMAT);
    if (saved === 'classic' || saved === 'modern' || saved === 'technical') {
      return saved;
    }
  } catch {
    // Default to classic
  }
  return 'classic';
}

export default function App() {
  const [bioData, setBioData] = useState<BioData>(loadInitialBioData);
  const [format, setFormat] = useState<BioDataFormat>(loadInitialFormat);
  const [activeTab, setActiveTab] = useState<MobileTab>('details');
  const [activeSection, setActiveSection] = useState<string>('personal');
  const [zoomMode, setZoomMode] = useState<'fit' | 'actual'>('fit');
  const [confirmClear, setConfirmClear] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [dismissedBanner, setDismissedBanner] = useState<boolean>(false);
  const isOnline = useOnlineStatus();
  const {isInstallable, isInstalled, install} = usePWAInstall();

  const previewViewportRef = useRef<HTMLDivElement>(null);
  const exportTargetRef = useRef<HTMLDivElement>(null);
  const [fitScale, setFitScale] = useState<number>(0.44);
  const [previewHeight, setPreviewHeight] = useState<number>(1123);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(bioData));
    } catch {
      // Ignore storage quota issues
    }
  }, [bioData]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FORMAT, format);
    } catch {
      // Ignore storage quota issues
    }
  }, [format]);

  useEffect(() => {
    const updateScale = () => {
      const container = previewViewportRef.current;
      if (container) {
        const availableWidth = Math.max(260, container.clientWidth - 24);
        setFitScale(Math.min(0.85, availableWidth / 794));
      }
      if (exportTargetRef.current) {
        setPreviewHeight(Math.max(1123, exportTargetRef.current.scrollHeight));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (previewViewportRef.current) {
      observer.observe(previewViewportRef.current);
    }
    if (exportTargetRef.current) {
      observer.observe(exportTargetRef.current);
    }
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [bioData, format, activeTab]);

  const handleDownloadPdf = async () => {
    if (!exportTargetRef.current || isExporting) return;
    setExportError(null);
    setIsExporting(true);
    try {
      await exportBioDataToPdf(exportTargetRef.current, bioData.name);
    } catch (err) {
      setExportError(
        err instanceof Error
          ? `PDF export failed (${err.message}). Use Print Bio-Data to save as PDF.`
          : 'PDF export encountered an error. Use Print Bio-Data to save as PDF.'
      );
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    setExportError(null);
    window.print();
  };

  const switchTab = (tab: MobileTab) => {
    setActiveTab(tab);
    setConfirmClear(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const activeScale = zoomMode === 'actual' ? 1 : fitScale;
  const activeFormatMeta = FORMAT_OPTIONS.find((f) => f.id === format) ?? FORMAT_OPTIONS[0];
  const currentTabTitle = TAB_ITEMS.find((t) => t.id === activeTab)?.label ?? 'Details';

  const filledEduCount = bioData.education.filter((e) => e.examPassed || e.board).length;
  const filledTechCount = bioData.technical.filter((t) => t.qualification || t.institute).length;
  const filledExpCount = bioData.isFresher
    ? 1
    : bioData.experience.filter((x) => x.organization || x.role).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Mobile Top App Bar (non-sticky so only bottom bar counts toward sticky height cap) */}
      <header className="no-print bg-white border-b border-slate-200">
        <div className="max-w-xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <span className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            FolioDraft
          </span>

          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap truncate">
            {currentTabTitle}
          </span>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl active:bg-blue-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {isExporting ? 'Saving...' : 'Save PDF'}
          </button>
        </div>
      </header>

      {/* Main Mobile App Scroll Canvas */}
      <main className="no-print max-w-xl mx-auto px-4 pt-4 pb-24">
        {!isOnline && (
          <div className="mb-3 px-3.5 py-2.5 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2">
            <WifiOff className="w-4 h-4 shrink-0 text-amber-700" />
            <span>Offline Mode — Your drafts and templates work from local cache.</span>
          </div>
        )}

        {isInstallable && !isInstalled && !dismissedBanner && (
          <div className="mb-3 px-3.5 py-2.5 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Smartphone className="w-4 h-4 text-blue-700 shrink-0" />
              <span className="text-xs font-semibold text-blue-950 truncate">
                Install FolioDraft on your phone
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={install}
                className="min-h-[36px] px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg cursor-pointer"
              >
                Install
              </button>
              <button
                type="button"
                onClick={() => setDismissedBanner(true)}
                className="min-h-[36px] px-2 text-xs font-medium text-blue-800 cursor-pointer"
              >
                Later
              </button>
            </div>
          </div>
        )}

        {exportError && (
          <div
            role="alert"
            className="mb-4 px-4 py-3 text-xs font-medium text-red-800 bg-red-50 border border-red-200 rounded-xl flex items-center justify-between gap-3"
          >
            <span>{exportError}</span>
            <button
              type="button"
              onClick={() => setExportError(null)}
              className="min-h-[44px] px-2 text-red-700 font-semibold shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* TAB 1: DETAILS EDITOR */}
        {activeTab === 'details' && (
          <BioDataForm
            data={bioData}
            onChange={setBioData}
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            onJumpToPreview={() => switchTab('preview')}
          />
        )}

        {/* TAB 2: FORMAT SELECTOR */}
        {activeTab === 'format' && (
          <div className="space-y-4">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-xl font-bold text-slate-900">
                  Bio-Data Designs
                </h1>
                <p className="text-xs text-slate-600 mt-0.5">
                  Three distinct A4 layouts styled live with your entered details.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500 whitespace-nowrap tabular-nums">
                3 Formats
              </span>
            </div>

            <FormatSelector
              selected={format}
              onSelect={setFormat}
              data={bioData}
              onPreviewFormat={() => switchTab('preview')}
            />
          </div>
        )}

        {/* TAB 3: LIVE A4 DOCUMENT PREVIEW */}
        {activeTab === 'preview' && (
          <div className="space-y-3.5">
            {/* Colorful Preview Design Switcher */}
            <div
              className="rounded-2xl p-3 border"
              style={{
                backgroundColor: activeFormatMeta.surfaceTint,
                borderColor: `${activeFormatMeta.primaryColor}33`,
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5 px-0.5">
                <span
                  className="text-xs font-bold tracking-tight"
                  style={{color: activeFormatMeta.primaryColor}}
                >
                  Choose Preview Design
                </span>
                <span className="text-[11px] font-medium text-slate-600 tabular-nums">
                  {Math.round(activeScale * 100)}% · A4 Portrait
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {FORMAT_OPTIONS.map((option) => {
                  const isSelected = format === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setFormat(option.id)}
                      aria-pressed={isSelected}
                      style={
                        isSelected
                          ? {
                              backgroundColor: option.primaryColor,
                              borderColor: option.primaryColor,
                              color: '#ffffff',
                            }
                          : {
                              backgroundColor: '#ffffff',
                              borderColor: '#cbd5e1',
                              color: '#0f172a',
                            }
                      }
                      className="min-h-[48px] px-2.5 py-2 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-center gap-1"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-3 h-3 rounded-full shrink-0 border border-white/60"
                          style={{
                            backgroundColor: isSelected
                              ? option.secondaryColor
                              : option.primaryColor,
                          }}
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-bold truncate leading-tight">
                          {option.name}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] truncate leading-tight ${
                          isSelected ? 'text-white/85' : 'text-slate-500'
                        }`}
                      >
                        {option.accentLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preview Toolbar */}
            <div className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-2xl p-2.5">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setZoomMode('fit')}
                  className={`min-h-[38px] px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    zoomMode === 'fit'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  Fit Screen
                </button>
                <button
                  type="button"
                  onClick={() => setZoomMode('actual')}
                  className={`min-h-[38px] px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    zoomMode === 'actual'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600'
                  }`}
                >
                  100% A4
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 rounded-xl active:bg-slate-200 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isExporting}
                  style={{backgroundColor: activeFormatMeta.primaryColor}}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white rounded-xl opacity-95 active:opacity-100 disabled:opacity-60 transition-opacity whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {isExporting ? 'PDF...' : 'PDF'}
                </button>
              </div>
            </div>

            {/* Colored Studio Preview Frame */}
            <div
              ref={previewViewportRef}
              style={{
                background: `linear-gradient(155deg, ${activeFormatMeta.primaryColor} 0%, #0f172a 100%)`,
              }}
              className="rounded-2xl p-3.5 shadow-inner"
            >
              <div
                className={
                  zoomMode === 'actual' ? 'overflow-x-auto pb-1' : 'flex justify-center overflow-hidden'
                }
              >
                <div
                  className="relative overflow-hidden shadow-2xl bg-white shrink-0 rounded-sm"
                  style={{
                    width: `${794 * activeScale}px`,
                    height: `${previewHeight * activeScale}px`,
                  }}
                >
                  <div
                    style={{
                      width: '794px',
                      transform: `scale(${activeScale})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <BioDataDocument data={bioData} format={format} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: EXPORT & DOCUMENT UTILITIES */}
        {activeTab === 'export' && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  {activeFormatMeta.name}
                  <span aria-hidden="true"> · </span>
                  <span>A4 Portrait</span>
                </div>
                <h1 className="font-display text-xl font-bold text-slate-900 mt-1 truncate">
                  {bioData.name || 'Untitled Bio-Data'}
                </h1>
                <div className="mt-1.5 text-xs text-slate-600 tabular-nums">
                  <span>{filledEduCount} Education</span>
                  <span aria-hidden="true"> · </span>
                  <span>{filledTechCount} Technical</span>
                  <span aria-hidden="true"> · </span>
                  <span>
                    {bioData.isFresher ? 'Fresher' : `${filledExpCount} Experience`}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isExporting}
                  className="w-full h-12 rounded-xl bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.99] disabled:opacity-60 transition-transform cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  {isExporting ? 'Generating A4 PDF...' : 'Download PDF'}
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full h-12 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm font-semibold flex items-center justify-center gap-2 active:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print Bio-Data
                </button>
              </div>
            </div>

            <PWAInstallButton />

            <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200 overflow-hidden">
              <button
                type="button"
                onClick={() => {
                  setBioData(SAMPLE_BIODATA);
                  switchTab('details');
                }}
                className="w-full min-h-[60px] px-4 py-3 flex items-center justify-between gap-3 text-left active:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-700">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900">Load Sample Bio-Data</div>
                    <div className="text-xs text-slate-500 truncate">
                      Fill form with an example engineering profile
                    </div>
                  </div>
                </div>
              </button>

              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="w-full min-h-[60px] px-4 py-3 flex items-center justify-between gap-3 text-left active:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center shrink-0 text-red-700">
                      <RotateCcw className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900">Start Blank</div>
                      <div className="text-xs text-slate-500 truncate">
                        Clear all fields to create a fresh bio-data
                      </div>
                    </div>
                  </div>
                </button>
              ) : (
                <div className="px-4 py-3.5 bg-red-50/70 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-red-900">
                    Clear all entered fields?
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="min-h-[40px] px-3 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setBioData(EMPTY_BIODATA);
                        setConfirmClear(false);
                        switchTab('details');
                      }}
                      className="min-h-[40px] px-3 text-xs font-semibold text-white bg-red-700 rounded-lg cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Fixed Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Primary app navigation"
        className="no-print fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="max-w-xl mx-auto grid grid-cols-4 h-16 items-center">
          {TAB_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchTab(item.id)}
                className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive ? 'text-blue-700' : 'text-slate-500 active:text-slate-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Unscaled 1:1 A4 Container used strictly for crisp PDF Capture and @media print */}
      <div
        aria-hidden="true"
        className="print-only-container fixed -left-[10000px] top-0 pointer-events-none"
      >
        <div ref={exportTargetRef}>
          <BioDataDocument data={bioData} format={format} />
        </div>
      </div>
    </div>
  );
}
