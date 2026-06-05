/**
 * Renders the LocalEdge AI wordmark from the square logo asset, cropping the
 * surrounding whitespace via a zoomed background so it sits cleanly in bars and
 * heroes. Keep width:height around 3.8:1 for correct framing.
 */
export function Logo({
  width = 168,
  height = 44,
  className = '',
}: {
  width?: number
  height?: number
  className?: string
}) {
  return (
    <div
      role="img"
      aria-label="LocalEdge AI"
      className={className}
      style={{
        width,
        height,
        backgroundImage: 'url(/logo.png)',
        backgroundSize: '120%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    />
  )
}
