import React from 'react';
import { Download } from 'lucide-react';
import { DOWNLOAD_CONFIG, isInstallerUrlConfigured } from '../config/downloadConfig';
import BrandLogo from './BrandLogo';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'Technology', href: '#technology' },
];

const CURRENT_YEAR = new Date().getFullYear();

const FEATURE_LINKS = [
  { label: 'Universal Voice Typing', href: '#features' },
  { label: 'AI-Enhanced Dictation', href: '#features' },
  { label: 'Personal Dictionary', href: '#features' },
  { label: 'Gmail & WhatsApp Modes', href: '#features' },
  { label: 'Transcription History & Excel Export', href: '#features' },
];

export default function Footer({ onPlaceholderNotice }) {
  const configured = isInstallerUrlConfigured();

  const handleDownloadClick = (event) => {
    if (!configured) {
      event.preventDefault();
      if (onPlaceholderNotice) onPlaceholderNotice();
    }
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#040408]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/45 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Short Description */}
          <div className="md:col-span-5">
            <a href="#home" aria-label="Z Assist home" className="inline-block">
              <BrandLogo size="md" showTagline />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              Z Assist is an AI-powered desktop voice assistant for Windows that transforms natural
              speech into clear, polished text across your favorite desktop applications.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-violet-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Features
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FEATURE_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-violet-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Download */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
              Download
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={DOWNLOAD_CONFIG.installerUrl}
                  target={configured ? '_blank' : undefined}
                  rel={configured ? 'noopener noreferrer' : undefined}
                  onClick={handleDownloadClick}
                  className="inline-flex items-center gap-2 rounded-lg border border-violet-500/35 bg-violet-500/15 px-3.5 py-2 text-sm font-medium text-violet-200 transition-colors hover:bg-violet-500/25 hover:text-white"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Windows Installer</span>
                </a>
              </li>
              <li>
                <a
                  href="#download"
                  className="text-xs text-zinc-400 transition-colors hover:text-zinc-200"
                >
                  System &amp; API Requirements
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-7 sm:flex-row">
          <p className="text-xs text-zinc-500">
            &copy; {CURRENT_YEAR} Z Assist. All rights reserved.
          </p>
          <p className="text-xs text-zinc-500">
            Built for Windows Desktop &bull; Powered by Google Gemini AI
          </p>
        </div>
      </div>
    </footer>
  );
}
