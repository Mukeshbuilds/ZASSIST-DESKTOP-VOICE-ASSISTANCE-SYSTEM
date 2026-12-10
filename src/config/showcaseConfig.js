/**
 * Product Showcase Configuration
 *
 * By default, `screenshotImage` is null so Z Assist renders interactive,
 * clearly labeled representative UI mockups.
 *
 * To replace any view with a real desktop application screenshot later:
 * 1. Place your image inside `src/assets/screenshots/` (or `public/screenshots/`).
 * 2. Import it or set `screenshotImage: '/screenshots/dashboard.png'`.
 */
export const SHOWCASE_VIEWS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'Z Assist Dashboard',
    subtitle: 'Overview of dictation controls, active modes, and recent transcriptions.',
    screenshotImage: null,
    screenshotAlt: 'Z Assist desktop dashboard interface',
  },
  {
    id: 'voice',
    label: 'Voice Assistant',
    title: 'Voice Assistant & Microphone Recording',
    subtitle: 'Real-time microphone capture with live audio waveform visualization.',
    screenshotImage: null,
    screenshotAlt: 'Z Assist voice assistant and microphone recording interface',
  },
  {
    id: 'dictation',
    label: 'AI Dictation',
    title: 'AI-Enhanced Dictation Controls',
    subtitle: 'Smart text processing, Gmail Professional Mode, and WhatsApp Casual Mode.',
    screenshotImage: null,
    screenshotAlt: 'Z Assist AI-enhanced dictation controls',
  },
  {
    id: 'dictionary',
    label: 'Personal Dictionary',
    title: 'Personal Dictionary',
    subtitle: 'Manage custom words, technical terms, and preferred spellings.',
    screenshotImage: null,
    screenshotAlt: 'Z Assist Personal Dictionary page',
  },
  {
    id: 'history',
    label: 'Transcription History',
    title: 'Transcription History & Excel Export',
    subtitle: 'Review past transcriptions and export organized records to Excel.',
    screenshotImage: null,
    screenshotAlt: 'Z Assist transcription history page',
  },
];
