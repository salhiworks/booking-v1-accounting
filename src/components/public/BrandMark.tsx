/** The mark: a figure with a double rule under it, the way a finished account is closed. Decorative. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect x="12" y="4" width="16" height="16" fill="currentColor" />
      <rect x="5" y="26" width="30" height="3" fill="currentColor" />
      <rect x="5" y="33" width="30" height="3" fill="currentColor" />
    </svg>
  )
}
