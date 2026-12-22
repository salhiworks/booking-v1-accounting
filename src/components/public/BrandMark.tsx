/** The mark: a figure with a double rule under it, the way a finished account is closed. Decorative. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 36" className={className} aria-hidden="true" focusable="false">
      <rect width="22" height="22" fill="currentColor" />
      <rect y="26.5" width="22" height="3" fill="currentColor" />
      <rect y="33" width="22" height="3" fill="currentColor" />
    </svg>
  )
}
