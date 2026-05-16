type MediaPlaceholderProps = {
  className?: string
  ratioClass?: string
  label?: string
  minHeightClass?: string
}

export function MediaPlaceholder({
  className = '',
  ratioClass,
  label = 'Visual placeholder',
  minHeightClass,
}: MediaPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative w-full overflow-hidden bg-surface-container ${ratioClass ?? ''} ${minHeightClass ?? ''} ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-surface-variant/50 via-surface-container to-surface-dim/80" />
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `linear-gradient(-45deg, #c4c7c7 12%, transparent 12%, transparent 50%, #c4c7c7 50%, #c4c7c7 62%, transparent 62%, transparent)`,
          backgroundSize: '16px 16px',
        }}
      />
    </div>
  )
}
