import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, KeyRound, Laptop, PackageCheck, Sparkles } from 'lucide-react';
import blackHoleImg from '../assets/black-hole.jpg';
import { DOWNLOAD_CONFIG } from '../config/downloadConfig';
import DownloadButton from './DownloadButton';

const REQUIREMENT_ICONS = [Laptop, PackageCheck, CheckCircle2, KeyRound];

export default function DownloadSection({ onPlaceholderNotice }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const horizonY = useTransform(scrollYProgress, [0, 1], [-36, 36]);
  const horizonScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.06]);

  return (
    <section ref={sectionRef} id="download" className="relative overflow-hidden py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl border border-violet-500/35 bg-[#0b0916] px-6 py-14 sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_90px_rgba(88,28,135,0.32)]"
        >
          {/* Black Hole Event-Horizon Backdrop */}
          <motion.div
            aria-hidden="true"
            style={
              shouldReduceMotion
                ? { opacity: 0.65 }
                : { y: horizonY, scale: horizonScale, opacity: 0.72 }
            }
            className="pointer-events-none absolute inset-0"
          >
            <img
              src={blackHoleImg}
              alt=""
              className="h-full w-full object-cover object-center brightness-110 contrast-125 saturate-115"
            />
            {/* Violet/electric-blue chromatic glow + balanced contrast scrim behind text */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.28)_0%,rgba(59,130,246,0.16)_45%,transparent_75%)] mix-blend-screen" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,7,16,0.68)_0%,rgba(8,7,16,0.42)_55%,rgba(5,5,9,0.85)_100%)]" />
          </motion.div>

          {/* Glowing purple/violet background accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.38)_0%,rgba(59,130,246,0.16)_50%,transparent_75%)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.25)_0%,transparent_70%)] blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/15 px-3.5 py-1 text-xs font-medium text-violet-200">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              Get Started on Windows
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl font-[var(--font-display)]">
              Ready to Transform the Way You Work?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
              Download Z Assist for Windows and experience a smarter way to interact with your
              computer using your voice.
            </p>

            <div className="mt-8 flex justify-center">
              <DownloadButton
                size="lg"
                onPlaceholderNotice={onPlaceholderNotice}
              />
            </div>

            {/* Additional Installer Information */}
            <div className="mt-10 grid grid-cols-1 gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
              {DOWNLOAD_CONFIG.requirements.map((item, idx) => {
                const Icon = REQUIREMENT_ICONS[idx % REQUIREMENT_ICONS.length];
                return (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.09] bg-black/30 px-3.5 py-3 backdrop-blur-sm"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-violet-300"
                      aria-hidden="true"
                    />
                    <span className="text-xs leading-relaxed text-zinc-300">{item}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
