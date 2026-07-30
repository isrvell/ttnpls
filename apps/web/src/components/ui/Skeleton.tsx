interface SkeletonProps {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular' | 'card'
}

export function Skeleton({ className = '', variant = 'rectangular' }: SkeletonProps) {
  const baseClasses = 'animate-shimmer bg-gradient-to-r from-[var(--color-surface-hover)] via-[var(--color-surface)] to-[var(--color-surface-hover)] bg-[length:200%_100%]'

  const variantClasses = {
    text: 'h-4 rounded-lg',
    circular: 'rounded-full',
    rectangular: 'rounded-2xl',
    card: 'rounded-[1.75rem] min-h-[120px]',
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`} />
  )
}

export function SkeletonCard() {
  return (
    <div className="card-base p-5 space-y-4">
      <div className="flex items-center gap-3.5">
        <Skeleton variant="rectangular" className="w-11 h-11 !rounded-2xl" />
        <div className="flex-1 space-y-2">
          <Skeleton variant="text" className="w-3/4 h-3.5" />
          <Skeleton variant="text" className="w-1/2 h-2.5" />
        </div>
      </div>
      <Skeleton variant="text" className="w-full h-8" />
      <Skeleton variant="text" className="w-full h-2" />
    </div>
  )
}

export function SkeletonBalance() {
  return (
    <div className="rounded-[2rem] p-[1.5px] bg-gradient-to-br from-[var(--color-surface-border)] to-[var(--color-surface-border)]">
      <div className="rounded-[calc(2rem-1.5px)] p-6 space-y-4" style={{ background: 'var(--color-surface)' }}>
        <Skeleton variant="text" className="w-28 h-3" />
        <Skeleton variant="text" className="w-44 h-9" />
        <Skeleton variant="text" className="w-36 h-7 !rounded-full" />
      </div>
    </div>
  )
}
