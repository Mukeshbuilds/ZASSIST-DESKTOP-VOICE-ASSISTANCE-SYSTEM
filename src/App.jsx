import React, { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Info, X } from 'lucide-react';
import DownloadSection from './components/DownloadSection';
import Features from './components/Features';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Navbar from './components/Navbar';
import ProductShowcase from './components/ProductShowcase';
import Technology from './components/Technology';
import { DOWNLOAD_CONFIG } from './config/downloadConfig';

export default function App() {
  const [showPlaceholderNotice, setShowPlaceholderNotice] = useState(false);

  const handlePlaceholderNotice = () => {
    setShowPlaceholderNotice(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050509] text-zinc-100 flex flex-col">
        <Navbar onPlaceholderNotice={handlePlaceholderNotice} />

        <main className="flex-1">
          <Hero onPlaceholderNotice={handlePlaceholderNotice} />
          <Features />
          <HowItWorks />
          <ProductShowcase />
          <Technology />
          <DownloadSection onPlaceholderNotice={handlePlaceholderNotice} />
        </main>

        <Footer onPlaceholderNotice={handlePlaceholderNotice} />

        {/* Notice displayed only while INSTALLER_DOWNLOAD_URL is still set to the placeholder */}
        <AnimatePresence>
          {showPlaceholderNotice && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="installer-notice-title"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
              onClick={() => setShowPlaceholderNotice(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md rounded-2xl border border-violet-500/35 bg-[#0e0e18] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
              >
                <button
                  type="button"
                  onClick={() => setShowPlaceholderNotice(false)}
                  aria-label="Close installer notice"
                  className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-500/15 text-violet-300">
                    <Info className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      id="installer-notice-title"
                      className="text-base font-semibold text-white font-[var(--font-display)]"
                    >
                      Installer Link Not Configured Yet
                    </h3>
                    <p className="text-xs text-zinc-400">Placeholder active</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  All download buttons point to{' '}
                  <code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-xs text-violet-300 font-[var(--font-mono)]">
                    {DOWNLOAD_CONFIG.installerUrl}
                  </code>
                  . Replace it in{' '}
                  <code className="rounded bg-white/[0.08] px-1.5 py-0.5 text-xs text-sky-300 font-[var(--font-mono)]">
                    src/config/downloadConfig.js
                  </code>{' '}
                  with your Google Drive installer link to enable direct downloads.
                </p>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowPlaceholderNotice(false)}
                    className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-sm font-medium text-white hover:opacity-95 transition-opacity"
                  >
                    Got it
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
