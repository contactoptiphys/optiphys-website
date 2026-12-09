import React from 'react'

/**
 * Pill buttons (Gemstech style).
 * - primary: dark ink pill with soft shadow, lifts on hover
 * - secondary: frosted glass pill
 * - amber: helmet-yellow pill with ink text
 * - ghost: text only
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium whitespace-nowrap transition-all duration-200 disabled:opacity-60 disabled:pointer-events-none'

  const variants = {
    primary: 'bg-ink text-white shadow-[0_8px_20px_-8px_rgba(23,25,30,0.55)] hover:-translate-y-0.5 hover:bg-black',
    secondary: 'glass text-ink hover:-translate-y-0.5 hover:bg-white/80',
    amber: 'bg-amber text-ink shadow-[0_8px_20px_-8px_rgba(245,179,1,0.7)] hover:-translate-y-0.5 hover:brightness-105',
    ghost: 'text-ink-2 hover:text-ink hover:bg-black/[0.04]',
  }

  const sizes = {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-6 text-[15px]',
  }

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return <a href={href} className={classes} onClick={onClick} {...props}>{children}</a>
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
