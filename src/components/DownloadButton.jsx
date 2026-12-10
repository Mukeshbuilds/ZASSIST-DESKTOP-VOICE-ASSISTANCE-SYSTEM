import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { DOWNLOAD_CONFIG, isInstallerUrlConfigured } from '../config/downloadConfig';

export default function DownloadButton({
  variant = 'primary',
  size = 'md',
  className = '',
  onPlaceholderNotice,
  label = DOWNLOAD_CONFIG.buttonLabel,
}) {
  const configured = isInstallerUrlConfigured();

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-sm gap-2 rounded-lg'
      : size === 'lg'
        ? 'px-7 py-3.5 text-base gap-2.5 rounded-xl'
        : 'px-5 py-2.5 text-sm gap-2 rounded-xl';

  const variantClasses =
    variant === 'primary'
      ? 'bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 text-white shadow-[0_0_24px_rgba(139,92,246,0.35)] hover:shadow-[0_0_32px_rgba(139,92,246,0.55)] border border-violet-400/30'
      : 'bg-white/[0.06] hover:bg-white/[0.11] text-white border border-white/15';

  const handleClick = (event) => {
    if (!configured) {
      event.preventDefault();
      if (onPlaceholderNotice) {
        onPlaceholderNotice();
      }
    }
  };

  return (
    <motion.a
      href={DOWNLOAD_CONFIG.installerUrl}
      target={configured ? '_blank' : undefined}
      rel={configured ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      className={`inline-flex items-center justify-center font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400 ${sizeClasses} ${variantClasses} ${className}`}
    >
      <Download className={size === 'lg' ? 'h-4 w-4 shrink-0' : 'h-3.5 w-3.5 shrink-0'} aria-hidden="true" />
      <span>{label}</span>
    </motion.a>
  );
}
