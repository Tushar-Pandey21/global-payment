import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Fin.com-inspired architectural frame with precision corner ticks
 * that illuminate smoothly in NixaFin Indigo on hover.
 */
export function CornerFrame({
  className = '',
}: {
  className?: string;
  tickColor?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 rounded-[28px] border border-line transition-colors duration-300 group-hover:border-indigo/35 ${className}`}
    />
  );
}

interface ActionButtonProps {
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'dark' | 'ghost-light';
  size?: 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function ActionButton({
  to,
  href,
  variant = 'primary',
  size = 'lg',
  children,
  className = '',
  onClick,
}: ActionButtonProps) {
  const sizes = {
    md: 'h-10 px-4 text-[13.5px]',
    lg: 'h-12 px-5 text-[14.5px]',
    xl: 'h-13 px-6 text-[15px]',
  }[size];

  const styles = {
    primary:
      'bg-indigo text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_28px_-12px_rgba(88,80,250,0.65)] hover:bg-indigo-dark',
    secondary:
      'bg-white text-ink border border-field hover:border-indigo hover:text-indigo-dark shadow-[0_6px_18px_-12px_rgba(21,20,43,0.22)]',
    dark: 'bg-ink text-white hover:bg-[#222044] shadow-[0_12px_28px_-14px_rgba(21,20,43,0.5)]',
    'ghost-light':
      'bg-white/10 text-white border border-white/25 hover:bg-white/20 backdrop-blur-sm',
  }[variant];

  const classes = `group relative inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold tracking-[-0.01em] transition-all duration-200 active:scale-[0.985] ${sizes} ${styles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer' : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
