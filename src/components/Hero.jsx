import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Mail,
  MessageCircle,
  Mic,
  Sparkles,
  Wand2,
} from 'lucide-react';
import blackHoleImg from '../assets/black-hole.jpg';
import DownloadButton from './DownloadButton';

const WAVEFORM_BARS = [
  0.32, 0.58, 0.44, 0.82, 0.96, 0.68, 0.52, 0.88, 0.74, 0.42,
  0.65, 0.94, 0.78, 0.55, 0.85, 0.62, 0.45, 0.76, 0.9, 0.52,
  0.38, 0.7, 0.54, 0.36,
];

const FLOATING_PARTICLES = [
  { id: 1, left: '8%', top: '20%', size: 3, delay: 0, duration: 7 },
  { id: 2, left: '22%', top: '74%', size: 2, delay: 1.2, duration: 9 },
  { id: 3, left: '46%', top: '14%', size: 3, delay: 0.6, duration: 8 },
  { id: 4, left: '68%', top: '82%', size: 2.5, delay: 1.8, duration: 7.5 },
  { id: 5, left: '88%', top: '26%', size: 3, delay: 0.9, duration: 8.5 },
  { id: 6, left: '92%', top: '64%', size: 2, delay: 2.1, duration: 9.5 },
];

const HERO_MODES = [
  {
    id: 'dictation',
    label: 'AI Dictation',
    icon: Sparkles,
    spoken:
      '"hey team quick update uh the Q3 onboarding deck is ready let me know if you want any changes before 4pm"',
    polished:
      'Hi team, quick update: the Q3 onboarding deck is ready. Please let me know if you would like any changes before 4:00 PM.',
    targetApp: 'Desktop Application',
  },
  {
    id: 'gmail',
    label: 'Gmail Mode',
    icon: Mail,
    spoken:
      '"send email to rachel thanks for the walkthrough yesterday attaching the revised scope let us align tomorrow morning"',
    polished:
      'Hi Rachel,\n\nThank you for yesterday’s walkthrough. I’ve attached the revised scope—let’s align on next steps tomorrow morning.',
    targetApp: 'Gmail Professional Mode',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Mode',
    icon: MessageCircle,
    spoken:
      '"hey sam running about ten mins late stuck in traffic start without me i will join right after"',
    polished:
      "Hey Sam! Running about 10 mins late due to traffic—feel free to start without me, I'll jump in right away.",
    targetApp: 'WhatsApp Casual Mode',
  },
];

export default function Hero({ onPlaceholderNotice }) {
  const [activeModeIndex, setActiveModeIndex] = useState(0);
  const heroRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.16]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [0.92, 0.48, 0.15]);
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveModeIndex((prev) => (prev + 1) % HERO_MODES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const currentMode = HERO_MODES[activeModeIndex];

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Black Hole Event-Horizon Parallax Backdrop */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? { opacity: 0.82 }
            : { y: bgY, scale: bgScale, opacity: bgOpacity }
        }
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={blackHoleImg}
          alt=""
          className="h-full w-full object-cover object-[56%_45%] sm:object-center brightness-110 contrast-125 saturate-115"
        />
        {/* Violet & electric-blue chromatic light blend without crushing highlights */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_42%,rgba(139,92,246,0.28)_0%,rgba(59,130,246,0.18)_38%,transparent_72%)] mix-blend-screen" />
        {/* Soft left readability scrim so Hero typography stays razor sharp */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#050509]/82 via-[#050509]/35 to-transparent" />
        <div className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#050509]/65 via-[#050509]/30 to-[#050509]/80" />
        {/* Seamless top & bottom edge fades into #050509 */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#050509] via-[#050509]/80 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#050509]/80 to-transparent" />
      </motion.div>

      {/* Subtle atmospheric grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-25" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.42, 0.62, 0.42], scale: [1, 1.05, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-36 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.28)_0%,rgba(59,130,246,0.12)_45%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.16)_0%,transparent_70%)] blur-3xl"
      />

      {/* Subtle floating AI particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {FLOATING_PARTICLES.map((particle) => (
          <motion.span
            key={particle.id}
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.25, 0.75, 0.25],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-violet-400 shadow-[0_0_10px_rgba(167,139,250,0.8)]"
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Headline, Description, CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200 shadow-[0_0_20px_rgba(139,92,246,0.18)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
              </span>
              <span>AI Voice Assistant for Windows Desktop</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
              className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] font-[var(--font-display)]"
            >
              Speak Naturally.{' '}
              <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-sky-400 bg-clip-text text-transparent">
                Type Anywhere.
              </span>{' '}
              Work Smarter.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg lg:mx-0"
            >
              Z Assist is an AI-powered voice assistant that transforms your speech into intelligent,
              polished text and helps you work faster across your desktop applications.
            </motion.p>

            {/* Primary & Secondary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
            >
              <DownloadButton
                size="lg"
                className="w-full sm:w-auto"
                onPlaceholderNotice={onPlaceholderNotice}
              />
              <motion.a
                href="#features"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-6 py-3.5 text-base font-medium text-zinc-100 transition-colors hover:bg-white/[0.08] hover:border-violet-400/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              >
                <span>Explore Features</span>
                <ArrowRight className="h-4 w-4 text-violet-300" aria-hidden="true" />
              </motion.a>
            </motion.div>

            {/* Compact Voice Waveform & Capability Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: 'easeOut' }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 text-xs text-zinc-400"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span>Universal Voice Typing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span>AI-Enhanced Dictation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Gmail &amp; WhatsApp Modes</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Realistic Z Assist Desktop Application Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            style={shouldReduceMotion ? undefined : { y: mockupY }}
            transition={{ duration: 0.65, delay: 0.18, ease: 'easeOut' }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient purple aura behind mockup */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-purple-500/10 to-blue-500/20 blur-2xl"
            />

            <div className="relative glass-panel purple-glow-border rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden">
              {/* Mockup Window Top Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="ml-2 text-xs font-medium text-zinc-400 font-[var(--font-mono)]">
                    Z Assist — Voice Studio
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Listening
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Mode Selector Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex flex-wrap gap-1.5 rounded-xl bg-black/40 p-1 border border-white/[0.06]">
                    {HERO_MODES.map((mode, idx) => {
                      const ModeIcon = mode.icon;
                      const active = idx === activeModeIndex;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setActiveModeIndex(idx)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                            active
                              ? 'bg-gradient-to-r from-violet-600/80 to-blue-600/80 text-white shadow-[0_0_14px_rgba(139,92,246,0.35)]'
                              : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                          }`}
                        >
                          <ModeIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{mode.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400">
                    <BookOpen className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    Personal Dictionary On
                  </span>
                </div>

                {/* Live Voice Waveform Bar */}
                <div className="rounded-xl border border-violet-500/20 bg-gradient-to-r from-violet-950/40 via-[#0e0e18] to-blue-950/30 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.45)]">
                        <Mic className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">Voice Capture Active</p>
                        <p className="text-[11px] text-zinc-400">Target: {currentMode.targetApp}</p>
                      </div>
                    </div>

                    {/* Animated Waveform */}
                    <div
                      className="flex h-9 items-center gap-[3px]"
                      aria-label="Animated voice waveform visualization"
                    >
                      {WAVEFORM_BARS.map((height, index) => (
                        <motion.span
                          key={index}
                          animate={{
                            scaleY: [height * 0.45, height, height * 0.35, height * 0.9, height * 0.5],
                          }}
                          transition={{
                            duration: 1.4 + (index % 5) * 0.18,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: index * 0.04,
                          }}
                          style={{ height: '100%', originY: 0.5 }}
                          className="w-[3px] rounded-full bg-gradient-to-t from-violet-500 via-purple-400 to-sky-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Speech Input -> AI Polished Output Preview */}
                <div className="grid gap-3">
                  <div className="rounded-xl border border-white/[0.06] bg-black/35 p-3.5">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-zinc-500 mb-1.5">
                      <span>Raw Spoken Input</span>
                      <span className="font-[var(--font-mono)] text-zinc-500">Microphone</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 italic">
                      {currentMode.spoken}
                    </p>
                  </div>

                  <div className="rounded-xl border border-violet-500/30 bg-violet-500/[0.06] p-3.5 shadow-[inset_0_1px_0_rgba(168,85,247,0.18)]">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-violet-300 mb-1.5">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Wand2 className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                        AI-Polished Output
                      </span>
                      <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[10px] font-medium text-violet-200">
                        Gemini AI
                      </span>
                    </div>
                    <p className="whitespace-pre-line text-xs sm:text-sm leading-relaxed text-zinc-100">
                      {currentMode.polished}
                    </p>
                  </div>
                </div>

                {/* Bottom Status Strip */}
                <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11px] text-zinc-400">
                  <span>Ready to insert into desktop app</span>
                  <span className="text-zinc-500">Representative UI Preview</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
