import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showWordmark = true,
  showTagline = false,
  className = '',
  onClick,
}) => {
  const iconDimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
    xl: 'w-14 h-14',
  }[size];

  const wordmarkSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  }[size];

  return (
    <div
      id="nexora-brand-logo"
      onClick={onClick}
      className={`inline-flex items-center gap-3 select-none ${onClick ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''} ${className}`}
    >
      {/* Custom Geometric Neural NEXORA Symbol */}
      <div className={`relative flex items-center justify-center ${iconDimensions} rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-500 shadow-md shadow-blue-500/20 text-white shrink-0 group`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-1.5"
        >
          {/* Neural connectivity nodes and forward chevron geometry */}
          <path
            d="M8 20L17 11L25 19L33 11"
            stroke="white"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-90"
          />
          <path
            d="M8 29L16 21L24 29L33 20"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Glowing Neural Synapse Nodes */}
          <circle cx="8" cy="20" r="2.5" fill="#67E8F9" />
          <circle cx="17" cy="11" r="2.5" fill="#FFFFFF" />
          <circle cx="25" cy="19" r="2.5" fill="#93C5FD" />
          <circle cx="33" cy="11" r="2.8" fill="#38BDF8" />
          <circle cx="8" cy="29" r="2.2" fill="#FFFFFF" />
          <circle cx="16" cy="21" r="2.5" fill="#67E8F9" />
          <circle cx="24" cy="29" r="2.5" fill="#FFFFFF" />
          <circle cx="33" cy="20" r="2.8" fill="#60A5FA" />
          {/* Forward Pulse Accent */}
          <path
            d="M26 12L34 20L26 28"
            stroke="#A5F3FC"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="2 3"
          />
        </svg>
      </div>

      {showWordmark && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span className={`font-display font-extrabold tracking-tight text-slate-900 dark:text-white ${wordmarkSizes}`}>
              NEXORA
            </span>
            <span className={`font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 ${wordmarkSizes}`}>
              AI
            </span>
          </div>
          {showTagline && (
            <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 dark:text-slate-400 mt-0.5">
              Intelligence in motion
            </span>
          )}
        </div>
      )}
    </div>
  );
};
