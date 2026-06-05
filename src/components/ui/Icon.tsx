type IconProps = {
  name: string
  className?: string
  filled?: boolean
  size?: number
  style?: React.CSSProperties
}

export function Icon({ name, className = '', filled = false, size, style }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontVariationSettings: filled ? "'FILL' 1" : undefined,
        fontSize: size ? `${size}px` : undefined,
        ...style,
      }}
    >
      {name}
    </span>
  )
}
