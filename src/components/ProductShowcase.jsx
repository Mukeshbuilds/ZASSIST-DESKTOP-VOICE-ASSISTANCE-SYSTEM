import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  BookOpen,
  Check,
  Copy,
  FileSpreadsheet,
  History,
  LayoutDashboard,
  Mail,
  MessageCircle,
  Mic,
  Plus,
  Search,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { SHOWCASE_VIEWS } from '../config/showcaseConfig';

const VIEW_ICONS = {
  dashboard: LayoutDashboard,
  voice: Mic,
  dictation: Wand2,
  dictionary: BookOpen,
  history: History,
};

const DICTIONARY_ENTRIES = [
  { term: 'Z Assist', category: 'Product', note: 'Preferred capitalization' },
  { term: 'Gemini API', category: 'Technical', note: 'Always uppercase API' },
  { term: 'OAuth 2.0', category: 'Technical', note: 'Preserve spacing & version' },
  { term: 'Kubernetes', category: 'Infrastructure', note: 'Technical term' },
];

const HISTORY_ENTRIES = [
  {
    id: 1,
    time: 'Today, 11:42 AM',
    mode: 'Gmail Mode',
    text: 'Hi Priya, following up on our product sync—please find the updated release schedule attached below.',
  },
  {
    id: 2,
    time: 'Today, 10:15 AM',
    mode: 'WhatsApp Mode',
    text: 'Hey! Just finished reviewing the mockups, looks super clean. Ready whenever you are for a quick call.',
  },
  {
    id: 3,
    time: 'Yesterday, 4:50 PM',
    mode: 'AI Dictation',
    text: 'Summary: Weekly engineering review covered voice capture latency, personal dictionary matching, and Excel export formatting.',
  },
];

const RECORDING_BARS = [
  0.28, 0.55, 0.72, 0.45, 0.9, 0.98, 0.68, 0.52, 0.84, 0.62,
  0.4, 0.76, 0.92, 0.58, 0.44, 0.82, 0.7, 0.48, 0.64, 0.35,
];

function MockupViewContent({ viewId }) {
  const [selectedAction, setSelectedAction] = useState('Rewrite');
  const [activeTone, setActiveTone] = useState('gmail');

  if (viewId === 'dashboard') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white font-[var(--font-display)]">
              Welcome to Z Assist
            </h3>
            <p className="text-xs text-zinc-400">
              Desktop voice assistant ready across supported Windows applications
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-violet-500/30 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-200">
            <Mic className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            <span>Universal Voice Typing Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="text-[11px] uppercase tracking-wider text-zinc-400">Active Writing Mode</p>
            <p className="mt-1.5 text-sm font-semibold text-white">Gmail Professional</p>
            <p className="mt-1 text-xs text-violet-300">AI-Enhanced Dictation</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="text-[11px] uppercase tracking-wider text-zinc-400">Personal Dictionary</p>
            <p className="mt-1.5 text-sm font-semibold text-white">24 Saved Terms</p>
            <p className="mt-1 text-xs text-zinc-400">Custom spellings synced</p>
          </div>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="text-[11px] uppercase tracking-wider text-zinc-400">Transcription History</p>
            <p className="mt-1.5 text-sm font-semibold text-white">18 Saved Entries</p>
            <p className="mt-1 text-xs text-sky-300">Ready for Excel export</p>
          </div>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-black/35 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-zinc-200">Recent Activity</span>
            <span className="text-[11px] text-zinc-500">Representative sample data</span>
          </div>
          <div className="space-y-2.5">
            {HISTORY_ENTRIES.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3.5 py-2.5"
              >
                <p className="text-xs text-zinc-300 line-clamp-1">{item.text}</p>
                <span className="shrink-0 rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-300">
                  {item.mode}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (viewId === 'voice') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white font-[var(--font-display)]">
              Voice Assistant Interface
            </h3>
            <p className="text-xs text-zinc-400">
              Speak naturally to transcribe and refine text in real time
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Mic Active
          </span>
        </div>

        {/* Microphone Recording Visualization */}
        <div className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-950/45 via-[#0d0d17] to-blue-950/35 p-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-600 text-white shadow-[0_0_28px_rgba(139,92,246,0.5)]">
            <Mic className="h-6 w-6" aria-hidden="true" />
          </div>

          <div className="mt-5 flex h-12 items-center justify-center gap-1">
            {RECORDING_BARS.map((bar, idx) => (
              <motion.span
                key={idx}
                animate={{ scaleY: [bar * 0.4, bar, bar * 0.35, bar * 0.85, bar * 0.45] }}
                transition={{
                  duration: 1.3 + (idx % 4) * 0.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: idx * 0.04,
                }}
                style={{ height: '100%', originY: 0.5 }}
                className="w-1 rounded-full bg-gradient-to-t from-violet-500 via-purple-400 to-sky-400"
              />
            ))}
          </div>

          <p className="mt-4 text-xs text-zinc-300">
            Listening via default Windows microphone…
          </p>
        </div>

        <div className="rounded-xl border border-white/[0.07] bg-black/40 p-4">
          <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-1.5">
            Live Dictation Preview
          </p>
          <p className="text-sm leading-relaxed text-zinc-200">
            “Please schedule a follow-up meeting for Thursday at 2:00 PM and share the updated
            project notes with the engineering team.”
          </p>
        </div>
      </div>
    );
  }

  if (viewId === 'dictation') {
    const actions = ['Rewrite', 'Summarize', 'Format', 'Correct', 'Translate'];
    return (
      <div className="space-y-5">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white font-[var(--font-display)]">
            AI-Enhanced Dictation Controls
          </h3>
          <p className="text-xs text-zinc-400">
            Choose smart text processing actions and app-specific writing modes
          </p>
        </div>

        {/* Writing Modes */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveTone('gmail')}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
              activeTone === 'gmail'
                ? 'border-violet-500/45 bg-violet-500/12 text-white'
                : 'border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold">Gmail Professional Mode</p>
              <p className="text-[11px] text-zinc-400">Structured, clear email tone</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTone('whatsapp')}
            className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all ${
              activeTone === 'whatsapp'
                ? 'border-sky-500/45 bg-sky-500/12 text-white'
                : 'border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold">WhatsApp Casual Mode</p>
              <p className="text-[11px] text-zinc-400">Natural conversational messaging</p>
            </div>
          </button>
        </div>

        {/* Smart Text Processing Pills */}
        <div>
          <p className="text-[11px] uppercase tracking-wider text-zinc-400 mb-2">
            Smart Text Processing
          </p>
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => (
              <button
                key={action}
                type="button"
                onClick={() => setSelectedAction(action)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                  selectedAction === action
                    ? 'border-violet-400/50 bg-violet-600/30 text-white'
                    : 'border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {action}
              </button>
            ))}
          </div>
        </div>

        {/* Output Preview */}
        <div className="rounded-xl border border-violet-500/25 bg-violet-500/[0.05] p-4">
          <div className="flex items-center justify-between text-[11px] text-violet-300 mb-2">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {selectedAction} • {activeTone === 'gmail' ? 'Gmail Mode' : 'WhatsApp Mode'}
            </span>
            <span className="text-zinc-400">Gemini AI</span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-zinc-200">
            {activeTone === 'gmail'
              ? 'Hello Alex,\n\nThank you for sending over the agenda. I have reviewed the items and am ready for tomorrow’s walkthrough.'
              : "Hey Alex! Just checked the agenda—everything looks great, see you at tomorrow's walkthrough!"}
          </p>
        </div>
      </div>
    );
  }

  if (viewId === 'dictionary') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white font-[var(--font-display)]">
              Personal Dictionary
            </h3>
            <p className="text-xs text-zinc-400">
              Custom words, technical terms, and preferred spellings
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/35 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-200">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Custom Word
          </span>
        </div>

        <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.07] bg-black/35">
          {DICTIONARY_ENTRIES.map((entry) => (
            <div
              key={entry.term}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium text-white">{entry.term}</p>
                <p className="text-xs text-zinc-400">{entry.note}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[11px] text-zinc-300">
                  {entry.category}
                </span>
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // history
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white font-[var(--font-display)]">
            Transcription History
          </h3>
          <p className="text-xs text-zinc-400">
            Access previously generated transcriptions and export to Excel
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-zinc-300">
            <Search className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            Filter
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-200">
            <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
            Export Excel
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {HISTORY_ENTRIES.map((entry) => (
          <div
            key={entry.id}
            className="rounded-xl border border-white/[0.07] bg-black/35 p-3.5"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-300">
                  {entry.mode}
                </span>
                <span className="text-[11px] text-zinc-500">{entry.time}</span>
              </div>
              <Copy className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-zinc-200">{entry.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const [activeViewId, setActiveViewId] = useState(SHOWCASE_VIEWS[0].id);
  const showcaseRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start 90%', 'center 58%'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const windowRotateX = useTransform(smoothScroll, [0, 1], [7, 0]);
  const windowScale = useTransform(smoothScroll, [0, 1], [0.94, 1]);
  const windowY = useTransform(smoothScroll, [0, 1], [28, 0]);

  const currentView =
    SHOWCASE_VIEWS.find((view) => view.id === activeViewId) || SHOWCASE_VIEWS[0];

  return (
    <section id="screenshots" className="relative overflow-hidden py-20 sm:py-28">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[920px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.16)_0%,rgba(59,130,246,0.08)_45%,transparent_72%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-violet-300">
            Representative UI Mockup
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl font-[var(--font-display)]">
            Experience Z Assist
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-400">
            Explore an interactive preview of Z Assist’s desktop workspace—from live voice
            capture and AI dictation controls to Personal Dictionary and Transcription History.
          </p>
        </motion.div>

        {/* Desktop Window Mockup with Scroll-Linked 3D Perspective Unfold */}
        <div ref={showcaseRef} style={{ perspective: '1200px' }} className="relative mx-auto mt-12 max-w-5xl">
          <motion.div
            initial={{ opacity: 0.65 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX: windowRotateX,
                    scale: windowScale,
                    y: windowY,
                    transformOrigin: 'center bottom',
                  }
            }
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative"
          >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-violet-600/20 via-purple-500/10 to-blue-500/20 blur-2xl"
          />

          <div className="relative glass-panel purple-glow-border rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.7)] overflow-hidden">
            {/* Window Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-white/[0.025] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-zinc-700" />
                <span className="h-3 w-3 rounded-full bg-zinc-700" />
                <span className="h-3 w-3 rounded-full bg-zinc-700" />
                <span className="ml-2 text-xs font-medium text-zinc-300 font-[var(--font-mono)]">
                  Z Assist Desktop — {currentView.title}
                </span>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-zinc-400">
                Representative UI Mockup
              </span>
            </div>

            {/* Mobile / Tablet View Switcher */}
            <div className="flex md:hidden gap-1.5 overflow-x-auto border-b border-white/[0.08] bg-black/30 px-4 py-2.5">
              {SHOWCASE_VIEWS.map((view) => {
                const Icon = VIEW_ICONS[view.id] || LayoutDashboard;
                const active = view.id === activeViewId;
                return (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setActiveViewId(view.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                        : 'text-zinc-400 bg-white/[0.03] hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{view.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Split Layout: Sidebar + Content */}
            <div className="grid md:grid-cols-12 min-h-[430px]">
              {/* Sidebar */}
              <aside className="hidden md:flex md:col-span-4 lg:col-span-3 flex-col justify-between border-r border-white/[0.07] bg-black/35 p-4">
                <div className="space-y-1">
                  <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    Workspace
                  </p>
                  {SHOWCASE_VIEWS.map((view) => {
                    const Icon = VIEW_ICONS[view.id] || LayoutDashboard;
                    const active = view.id === activeViewId;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setActiveViewId(view.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all ${
                          active
                            ? 'bg-gradient-to-r from-violet-600/25 to-blue-600/15 text-white border border-violet-500/35 shadow-[0_0_20px_rgba(139,92,246,0.18)]'
                            : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100 border border-transparent'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${active ? 'text-violet-300' : 'text-zinc-500'}`}
                          aria-hidden="true"
                        />
                        <span>{view.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[11px] text-zinc-400">
                  <p className="font-medium text-zinc-200">Gemini API Ready</p>
                  <p className="mt-0.5 text-zinc-500">
                    Powers AI dictation, rewriting, and smart formatting.
                  </p>
                </div>
              </aside>

              {/* Main View Area (renders real screenshot if configured, otherwise interactive mockup) */}
              <div className="md:col-span-8 lg:col-span-9 p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentView.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  >
                    {currentView.screenshotImage ? (
                      <img
                        src={currentView.screenshotImage}
                        alt={currentView.screenshotAlt}
                        className="w-full rounded-xl border border-white/10 object-cover"
                      />
                    ) : (
                      <MockupViewContent viewId={currentView.id} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
