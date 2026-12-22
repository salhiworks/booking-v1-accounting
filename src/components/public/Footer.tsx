import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** The end of the account: the amount column stops at a double rule, then the small print. */
export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  return (
    <footer className="border-t border-line">
      <div className="sheet sheet-md">
        <div className="sheet-row">
          <div className="pt-14 md:pb-16 md:pr-8 lg:pt-20">
            <BrandMark className="h-11 w-11 text-primary" />
            <p className="mt-5 max-w-[30rem] break-words font-display text-[28px] font-medium leading-[1.15] lg:text-[34px]">{name || SITE.fallbackName}</p>
            {address && (
              <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-[44px] items-center break-words text-ink-muted underline-offset-4 hover:text-ink hover:underline">
                <span>
                  {address}
                  <span className="sr-only"> (opens Google Maps in a new tab)</span>
                </span>
              </a>
            )}
          </div>
          <div className="sheet-amount pb-12 pt-6 md:self-end md:pb-16 md:pt-14">
            {phone && (
              <a href={telHref(phone)} className="tnum flex min-h-[44px] items-center font-semibold underline-offset-4 hover:underline">
                {phone}
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className="flex min-h-[44px] items-center text-[16px] underline-offset-4 [overflow-wrap:anywhere] hover:underline">
                {email}
              </a>
            )}
            {groups.length > 0 && (
              <ul className="mt-3 space-y-2.5 text-[16px]">
                {groups.map((g) => (
                  <li key={g.label}>
                    <span className="block text-ink-muted">{g.label}</span>
                    <span className="tnum block">{g.hours}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="double-rule" aria-hidden="true" />
        <div className="flex flex-col gap-x-8 gap-y-1 pb-8 pt-5 text-[15px] text-ink-muted md:flex-row md:items-center md:justify-between">
          <p className="max-w-[44rem]">
            © {new Date().getFullYear()} {name || SITE.fallbackName}. The information on this website is general and is not tax advice.
          </p>
          <Link to="/admin" className="inline-flex min-h-[44px] shrink-0 items-center self-start underline-offset-4 hover:text-ink hover:underline md:self-auto">
            Owner sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
