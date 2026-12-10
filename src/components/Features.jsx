import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen,
  FileSpreadsheet,
  History,
  Mail,
  MessageCircle,
  Mic,
  Sparkles,
  Wand2,
} from 'lucide-react';

const FEATURES = [
  {
    title: 'Universal Voice Typing',
    description: 'Dictate text into supported desktop applications using voice.',
    icon: Mic,
    accent: 'from-violet-500/20 to-purple-500/10 text-violet-300 border-violet-500/30',
  },
  {
    title: 'AI-Enhanced Dictation',
    description: 'Transform raw speech into clear, polished text.',
    icon: Sparkles,
    accent: 'from-purple-500/20 to-blue-500/10 text-purple-300 border-purple-500/30',
  },
  {
    title: 'Personal Dictionary',
    description: 'Save custom words, technical terms, and preferred spellings.',
    icon: BookOpen,
    accent: 'from-blue-500/20 to-violet-500/10 text-sky-300 border-sky-500/30',
  },
  {
    title: 'Smart Text Processing',
    description: 'Rewrite, summarize, format, correct, and translate text.',
    icon: Wand2,
    accent: 'from-violet-500/20 to-indigo-500/10 text-violet-300 border-violet-500/30',
  },
  {
    title: 'Gmail Professional Writing Mode',
    description: 'Generate polished, professional writing for Gmail.',
    icon: Mail,
    accent: 'from-indigo-500/20 to-blue-500/10 text-indigo-300 border-indigo-500/30',
  },
  {
    title: 'WhatsApp Casual Writing Mode',
    description: 'Create natural and conversational messages for WhatsApp.',
    icon: MessageCircle,
    accent: 'from-sky-500/20 to-violet-500/10 text-sky-300 border-sky-500/30',
  },
  {
    title: 'Transcription History',
    description: 'Access and manage previously generated transcriptions.',
    icon: History,
    accent: 'from-purple-500/20 to-violet-500/10 text-purple-300 border-purple-500/30',
  },
  {
    title: 'Excel Export',
    description: 'Export transcription data into organized Excel files.',
    icon: FileSpreadsheet,
    accent: 'from-blue-500/20 to-purple-500/10 text-blue-300 border-blue-500/30',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 160, damping: 20 },
  },
};

export default function Features() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [-45, 45]);

  return (
    <section ref={sectionRef} id="features" className="relative overflow-hidden py-20 sm:py-28">
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: glowY }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.14)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-violet-300">
            Capabilities
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl font-[var(--font-display)]">
            Everything You Need to Work Smarter
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Powerful AI voice and productivity features designed to make everyday computer work
            faster and easier.
          </p>
        </motion.div>

        {/* Responsive 8-card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="group relative flex h-full flex-col rounded-2xl glass-card p-6 transition-colors duration-300 hover:border-violet-500/35 hover:bg-white/[0.045]"
              >
                {/* Subtle hover purple glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-violet-500/15 via-transparent to-blue-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative flex h-full flex-col">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${feature.accent} shadow-[0_0_20px_rgba(139,92,246,0.14)] transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-white font-[var(--font-display)]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
