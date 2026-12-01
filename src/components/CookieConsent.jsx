import React, { useState, useEffect } from 'react';
import { Cookie, X, SlidersHorizontal, Check } from 'lucide-react';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true, // Always active
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('iq_sync_cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const saveConsent = (type, customPrefs = null) => {
    const data = {
      status: type, // 'all', 'rejected', 'custom'
      timestamp: new Date().toISOString(),
      preferences: customPrefs || (type === 'all'
        ? { necessary: true, analytics: true, marketing: true }
        : { necessary: true, analytics: false, marketing: false }),
    };

    localStorage.setItem('iq_sync_cookie_consent', JSON.stringify(data));
    setClosing(true);
    setTimeout(() => {
      setVisible(false);
      setClosing(false);
    }, 450);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Cookie Privacy Consent"
      className={`fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 max-w-[360px] w-[calc(100vw-32px)] bg-[#0F0F0F]/95 backdrop-blur-[12px] text-white border border-white/[0.08] rounded-[18px] shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-5 sm:p-6 transition-all duration-500 ease-out select-none ${
        closing
          ? 'opacity-0 translate-y-6 scale-95 pointer-events-none'
          : 'opacity-100 translate-y-0 scale-100 animate-in fade-in slide-in-from-bottom-6'
      }`}
    >
      {!showCustomize ? (
        /* Main Banner Content */
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-white/5 border border-white/10 text-purple-400">
                <Cookie className="w-4 h-4 text-purple-400" />
              </div>
              <h3 className="text-sm font-bold text-white tracking-tight">
                We value your privacy.
              </h3>
            </div>
            <button
              onClick={() => saveConsent('rejected')}
              className="text-white/40 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Dismiss banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Description */}
          <p className="text-xs text-white/70 leading-relaxed font-normal">
            IQ Sync uses cookies to improve your browsing experience, analyze website performance, and enhance our services. You can accept all cookies or customize your preferences.
          </p>

          {/* Buttons Stack */}
          <div className="space-y-2 pt-1">
            <div className="grid grid-cols-2 gap-2">
              {/* Accept All (Primary) */}
              <button
                onClick={() => saveConsent('all')}
                className="w-full py-2.5 px-3 rounded-xl bg-white text-black hover:bg-slate-100 font-semibold text-xs transition-all duration-200 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 active:scale-[0.98]"
              >
                Accept All
              </button>

              {/* Customize */}
              <button
                onClick={() => setShowCustomize(true)}
                className="w-full py-2.5 px-3 rounded-xl bg-transparent text-white border border-white/20 hover:bg-white/10 font-medium text-xs flex items-center justify-center gap-1.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 active:scale-[0.98]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-white/70" />
                <span>Customize</span>
              </button>
            </div>

            {/* Reject Button */}
            <button
              onClick={() => saveConsent('rejected')}
              className="w-full py-1.5 text-center text-xs font-medium text-white/50 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30"
            >
              Reject Non-Essential
            </button>
          </div>
        </div>
      ) : (
        /* Customize Preferences Panel */
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-purple-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                Cookie Preferences
              </h4>
            </div>
            <button
              onClick={() => setShowCustomize(false)}
              className="text-xs text-white/60 hover:text-white font-medium"
            >
              Back
            </button>
          </div>

          <div className="space-y-3 max-h-56 overflow-y-auto pr-1 text-xs">
            {/* Necessary */}
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">Strictly Necessary</span>
                <span className="text-[10px] text-white/50">Required for platform security & operation</span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-purple-300">
                Always Active
              </span>
            </div>

            {/* Analytics */}
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">Analytics Cookies</span>
                <span className="text-[10px] text-white/50">Helps us measure site performance</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={(e) =>
                    setPreferences({ ...preferences, analytics: e.target.checked })
                  }
                  className="sr-only peer"
                />
                <div className="w-8 h-4 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-purple-600" />
              </label>
            </div>

            {/* Marketing */}
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <span className="font-semibold text-white block">Marketing Cookies</span>
                <span className="text-[10px] text-white/50">Tailored features & recommendations</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={(e) =>
                    setPreferences({ ...preferences, marketing: e.target.checked })
                  }
                  className="sr-only peer"
                />
                <div className="w-8 h-4 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-purple-600" />
              </label>
            </div>
          </div>

          <div className="pt-1 flex items-center gap-2">
            <button
              onClick={() => saveConsent('custom', preferences)}
              className="w-full py-2.5 px-3 rounded-xl bg-white text-black hover:bg-slate-100 font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Preferences</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
