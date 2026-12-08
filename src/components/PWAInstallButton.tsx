import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ variant?: 'primary' | 'secondary' }> = ({
  variant = 'secondary',
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState<boolean>(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setShowGuide(true);
  };

  const label = isInstallable
    ? 'Install App'
    : isIOS
    ? 'Install on iOS'
    : isAndroid
    ? 'Install on Android'
    : 'Install Mobile / Desktop App';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
          variant === 'primary'
            ? 'bg-[#1E40AF] text-white hover:bg-[#1E3A8A]'
            : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
        }`}
      >
        {isInstallable ? <Download className="w-4 h-4" /> : <Smartphone className="w-4 h-4 text-[#1E40AF]" />}
        <span>{label}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200">
              <div>
                <h3 id="pwa-guide-title" className="text-base font-semibold text-slate-900">
                  Install RevenueOS App
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Compatible with Android 9+, iOS Safari, and Desktop Chrome / Edge
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs text-slate-700 leading-relaxed">
              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="font-semibold text-slate-900">iPhone &amp; iPad (iOS Safari)</div>
                <p className="mt-1 text-slate-600">
                  1. Open this URL in <strong>Safari</strong>.<br />
                  2. Tap the <strong>Share</strong> icon in the toolbar.<br />
                  3. Scroll down and tap <strong>Add to Home Screen</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="font-semibold text-slate-900">Android 9 through Latest Android</div>
                <p className="mt-1 text-slate-600">
                  1. Open this URL in <strong>Chrome</strong> or <strong>Edge</strong>.<br />
                  2. Tap the <strong>Install App</strong> prompt or browser menu (three dots).<br />
                  3. Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline Mode — Cached workspace &amp; local CRM active</span>
    </div>
  );
};
