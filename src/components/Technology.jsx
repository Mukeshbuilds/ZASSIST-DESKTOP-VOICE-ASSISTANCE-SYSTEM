import React from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Code2,
  Cpu,
  Monitor,
  Server,
  Sparkles,
  TerminalSquare,
} from 'lucide-react';

const TECHNOLOGIES = [
  {
    name: 'Electron',
    role: 'Desktop Application Shell',
    icon: Monitor,
  },
  {
    name: 'React',
    role: 'Responsive Desktop UI',
    icon: Atom,
  },
  {
    name: 'Node.js',
    role: 'Desktop Runtime & Services',
    icon: TerminalSquare,
  },
  {
    name: 'Express.js',
    role: 'Local Application API Layer',
    icon: Server,
  },
  {
    name: 'Google Gemini AI',
    role: 'AI Dictation & Text Processing',
    icon: Sparkles,
  },
  {
    name: 'JavaScript',
    role: 'Core Application Logic',
    icon: Code2,
  },
  {
    name: 'Windows Automation',
    role: 'Desktop Text Insertion',
    icon: Cpu,
  },
];

export default function Technology() {
  return (
    <section
      id="technology"
      className="relative border-t border-white/[0.06] bg-[#07070d]/70 py-20 sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-violet-300">
            Architecture
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl font-[var(--font-display)]">
            Powered by Modern AI Technology
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Built on proven desktop and web technologies paired with Google Gemini AI and native
            Windows automation.
          </p>
        </motion.div>

        <div className="mt-14 flex flex-wrap justify-center gap-4">
          {TECHNOLOGIES.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 22, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 180,
                  damping: 20,
                  delay: index * 0.05,
                }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group flex w-full sm:w-[230px] items-center gap-3.5 rounded-2xl glass-card p-4 transition-colors duration-300 hover:border-violet-500/45 hover:bg-white/[0.05] hover:shadow-[0_10px_30px_rgba(124,58,237,0.16)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-gradient-to-br from-violet-500/20 to-blue-500/10 text-violet-300 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white font-[var(--font-display)]">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-zinc-400 truncate">{tech.role}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
