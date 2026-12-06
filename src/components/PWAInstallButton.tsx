import React, {useState} from 'react';
import {Check, Copy, Share2, Smartphone} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const {isInstallable, isInstalled, isIOS, isAndroid, install} = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'FolioDraft Bio-Data Builder',
          text: 'Create and export your bio-data on your phone',
          url: window.location.href,
        });
      } catch {
        // User dismissed share sheet
      }
    } else {
      await handleCopyLink();
    }
  };

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-sm font-bold text-slate-900">Install App on Phone</h2>
            <p className="text-xs text-slate-600 mt-0.5 leading-snug">
              Add FolioDraft to your home screen for full-screen mobile use and offline access.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isInstallable ? (
            <button
              type="button"
              onClick={install}
              className="flex-1 min-h-[44px] px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-xl active:bg-blue-800 transition-colors cursor-pointer"
            >
              Install App Now
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="flex-1 min-h-[44px] px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-xl active:bg-slate-800 transition-colors cursor-pointer"
            >
              {isIOS ? 'Install on iPhone' : isAndroid ? 'Install on Android' : 'Phone Setup Guide'}
            </button>
          )}

          <button
            type="button"
            onClick={handleShare}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-slate-100 rounded-xl active:bg-slate-200 transition-colors shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5" />}
            {copied ? 'Link Copied' : 'Share Link'}
          </button>
        </div>
      </div>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="phone-install-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
            <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto sm:hidden" />
            <div>
              <h3 id="phone-install-title" className="font-display text-lg font-bold text-slate-900">
                Add FolioDraft to Your Phone
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Install as a standalone mobile app with offline support:
              </p>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-bold text-slate-900">Android (Chrome / Edge)</div>
                <p className="leading-relaxed">
                  1. Open this app link in <strong>Chrome</strong> on your phone.<br />
                  2. Tap the <strong>⋮ Menu</strong> (top-right) and choose{' '}
                  <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <div className="font-bold text-slate-900">iPhone / iPad (Safari)</div>
                <p className="leading-relaxed">
                  1. Open this app link in <strong>Safari</strong>.<br />
                  2. Tap the <strong>Share</strong> icon and choose{' '}
                  <strong>Add to Home Screen</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-xl cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'App URL Copied' : 'Copy App Link'}
              </button>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="min-h-[44px] px-5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-xl cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
