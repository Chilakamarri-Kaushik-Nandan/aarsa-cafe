import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-[#C6A16B] text-[#17110E] hover:bg-[#d6b37e] shadow-[0_10px_30px_-10px_rgba(198,161,107,0.45)] border border-[#C6A16B]',
  secondary:
    'bg-transparent text-[#E9DCC7] border border-[#C6A16B]/45 hover:border-[#C6A16B] hover:bg-[#C6A16B]/10',
  ghost:
    'bg-transparent text-[#E9DCC7]/85 hover:text-[#FFFFFF] hover:bg-[#302018]/60 border border-transparent',
  mocha:
    'bg-[#302018] text-[#E9DCC7] border border-[#C6A16B]/25 hover:border-[#C6A16B]/60 hover:bg-[#3d291f]',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs tracking-[0.14em]',
  md: 'px-6 py-3 text-xs sm:text-sm tracking-[0.15em]',
  lg: 'px-8 py-3.5 text-sm tracking-[0.16em]',
};

export const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    to,
    href,
    className = '',
    disabled = false,
    type = 'button',
    ...props
  },
  ref
) {
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-full font-medium uppercase transition-all duration-300 ease-out cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A16B] active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed disabled:active:scale-100 ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`;

  if (to && !disabled) {
    return (
      <Link ref={ref} to={to} className={baseClasses} {...props}>
        {children}
      </Link>
    );
  }

  if (href && !disabled) {
    return (
      <a ref={ref} href={href} className={baseClasses} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={baseClasses}
      {...props}
    >
      {children}
    </button>
  );
});
