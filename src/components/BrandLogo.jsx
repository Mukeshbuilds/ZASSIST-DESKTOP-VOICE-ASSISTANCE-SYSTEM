import React from 'react';
import logoSvg from '../assets/z-assist-logo.svg';

export default function BrandLogo({ size = 'md', showTagline = false }) {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-10 w-10' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 rounded-xl bg-violet-500/30 blur-md opacity-70" aria-hidden="true" />
        <img
          src={logoSvg}
          alt="Z Assist logo"
          className={`${iconSize} relative rounded-xl object-contain`}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`${textSize} font-semibold tracking-tight text-white font-[var(--font-display)]`}>
          Z <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-sky-400 bg-clip-text text-transparent">Assist</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[10px] font-medium tracking-wider uppercase text-zinc-400">
            AI Voice Assistant
          </span>
        )}
      </div>
    </div>
  );
}
