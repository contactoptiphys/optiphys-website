import React from 'react'

/**
 * Frosted white card (Gemstech `.glass`, rounded-3xl).
 * `solid` swaps the blur for a near-opaque white — needed inside 3D flip cards,
 * where backdrop-filter does not render reliably.
 */
const Card = ({
  children,
  className = '',
  hover = true,
  solid = false,
  onClick,
  ...props
}) => {
  const baseStyles = `${solid ? 'card-solid' : 'glass'} p-6 rounded-3xl`

  const hoverStyles = hover
    ? 'transition-all duration-300 hover:bg-white/80 group'
    : ''

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
