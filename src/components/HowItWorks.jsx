import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { AppWindow, Mic, Sparkles } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Speak Naturally',
    description:
      'Press your voice shortcut or open Z Assist and speak naturally through your microphone at your normal pace.',
    icon: Mic,
  },
  {
    number: '02',
    title: 'AI Processes Your Voice',
    description:
      'Z Assist captures your speech and uses AI to clean phrasing, apply your Personal Dictionary, and refine tone and structure.',
    icon: Sparkles,
  },
  {
    number: '03',
    title: 'Get Your Text',
    description:
      'Your resulting polished text is ready to insert directly into supported desktop applications like Gmail, WhatsApp, and more.',
    icon: AppWindow,
  },
];

export default function HowItWorks() {
  const stepsContainerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stepsContainerRef,
    offset: ['start 82%', 'center 52%'],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#07070d]/80 py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-violet-300">
            Workflow
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl font-[var(--font-display)]">
            From Voice to Text in Seconds
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            A streamlined three-step desktop workflow built to turn spoken ideas into ready-to-use
            writing.
          </p>
        </motion.div>

        {/* Steps Grid with Scroll-Driven Animated Connecting Line */}
        <div ref={stepsContainerRef} className="relative mt-16">
          {/* Desktop scroll-linked connecting line */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-14 left-[16.5%] right-[16.5%] h-[2px] rounded-full bg-white/[0.08]"
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? { scaleX: 1, originX: 0 }
                  : { scaleX: lineProgress, originX: 0 }
              }
              className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 via-purple-400 to-sky-400 shadow-[0_0_16px_rgba(139,92,246,0.75)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-8">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
                  whileHover={{ y: -4 }}
                  className="relative flex flex-col items-center text-center rounded-2xl glass-card p-7 sm:p-8 hover:border-violet-500/35 transition-colors duration-300"
                >
                  {/* Number & Icon Node */}
                  <div className="relative flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl bg-violet-500/25 blur-lg"
                    />
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/35 bg-gradient-to-br from-violet-600/30 via-purple-600/20 to-blue-600/25 text-violet-200 shadow-[0_0_24px_rgba(139,92,246,0.28)]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="absolute -top-2.5 -right-3 rounded-full border border-violet-400/40 bg-[#0d0d16] px-2 py-0.5 text-[11px] font-semibold tracking-wider text-violet-300 font-[var(--font-mono)]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold text-white font-[var(--font-display)]">
                    Step {index + 1}: {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
