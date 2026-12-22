import { useEffect, useId, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#before', label: 'What to bring' },
  { href: '#location', label: 'Hours and location' },
]

export function SiteHeader() {
  const { setup } = useBusiness()
  const { name, phone } = useBusinessIdentity()
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page">
      {/* The same two columns as the page below: the name and the links, then the amount column with the button. */}
      <div className="sheet sheet-lg">
        <div className="flex min-h-[64px] items-center justify-between gap-3 py-2 lg:grid lg:min-h-[76px] lg:grid-cols-[minmax(0,1fr)_var(--amount)] lg:gap-0">
        <div className="flex min-w-0 items-center justify-between gap-6 lg:pr-6 xl:pr-8">
        {/* The full business name, never cut off: it wraps to a second line on the narrowest phones. */}
        <a href="#top" className="flex min-h-[44px] min-w-0 items-center gap-3">
          <BrandMark className="h-9 w-auto shrink-0 text-primary" />
          {/* A long name is set smaller, so the header stays a header. */}
          <span className={`min-w-0 text-pretty break-words font-display font-medium leading-[1.15] text-ink ${name.length > 36 ? 'text-[16px]' : 'text-[18px] lg:text-[20px]'}`}>
            {name || (setup === 'loading' ? '' : SITE.fallbackName)}
          </span>
        </a>

        <nav aria-label="Main" className="hidden shrink-0 items-center lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-[44px] items-center px-2.5 text-[15px] text-ink-muted underline-offset-[6px] hover:text-ink hover:underline xl:px-3.5">
              {l.label}
            </a>
          ))}
        </nav>
        </div>

        <div className="hidden lg:block lg:pl-6 xl:pl-8">
          <a href="#book" className="btn-primary w-full">
            Book an appointment
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          {phone && (
            <a href={telHref(phone)} className="btn-quiet h-11 w-11 px-0 sm:hidden" aria-label={`Call ${phone}`}>
              <Phone size={19} aria-hidden="true" />
            </a>
          )}
          <a href="#book" className="btn-primary hidden px-4 sm:inline-flex">
            Book an appointment
          </a>
          <button
            type="button"
            className="btn-quiet h-11 w-11 px-0 text-ink"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-line bg-page lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-3">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[48px] items-center border-b border-line text-[18px] text-ink last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="btn-primary mt-3 w-full">
            Book an appointment
          </a>
        </nav>
      </div>
    </header>
  )
}
