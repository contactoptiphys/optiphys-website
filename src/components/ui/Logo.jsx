import React from 'react'

/**
 * OptiPhys logo — ink version of the company mark with the "OptiPhys" wordmark.
 * The 2px vertical cut through the "O" is painted in `cutColor`, which must match
 * whatever sits behind the logo (default: the white glass header/footer).
 *
 * @param {number} size - logo mark size in px
 * @param {string} cutColor - colour of the cut line through the "O"
 * @param {string} className - extra classes for the wrapper
 */
const Logo = ({ size = 64, cutColor = '#fbfbfa', className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      <img
        src="/optiphys-mark-ink.png"
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        className="flex-shrink-0 object-contain"
        style={{ width: size, height: size }}
      />
      <span className="relative font-wordmark font-semibold tracking-[-0.055em] text-ink"
        style={{ fontSize: Math.round(size * 0.5), lineHeight: 1 }}>
        <span className="relative inline-block">
          O<span aria-hidden="true" className="absolute" style={{ left: '50%', top: '0%', width: '2px', height: '100%', background: cutColor, transform: 'translateX(-50%)' }} />
        </span>ptiPhys
      </span>
    </div>
  )
}

export default Logo
