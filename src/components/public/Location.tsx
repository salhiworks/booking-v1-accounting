import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { images } from '@/data/images'
import { mapsHref, telHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'
import { EmailText } from './EmailText'

/** The week as a ledger: the day in the text column, its hours in the amount column. All from the dashboard. */
export function Location() {
  const { loading, known, days, closures } = useWeek()
  const { address, phone, email } = useBusinessIdentity()
  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-[64px] lg:scroll-mt-[76px]">
      <div className="sheet sheet-md py-16 sm:py-20 lg:py-28">
        <h2 id="location-title" className="h-section">
          Hours and location
        </h2>
        <div className="week-grid mt-10 lg:mt-14">
          <div className="week-photo-box">
            <img
              src={images.office.src}
              srcSet={images.office.srcSet}
              sizes="(min-width: 1024px) 480px, 100vw"
              width={images.office.width}
              height={images.office.height}
              alt={images.office.alt}
              loading="lazy"
              className="week-photo"
            />
          </div>

          <div className="week-hours">
            {loading ? (
              <div className="space-y-2" aria-hidden="true">
                {Array.from({ length: 7 }, (_, i) => (
                  <div key={i} className="skeleton h-10" />
                ))}
              </div>
            ) : !known ? (
              <p className="border-t border-ink py-4 text-ink-muted">Opening hours will be published soon.</p>
            ) : (
              <table className="week">
                <caption className="sr-only">Opening hours, Monday to Sunday, in the business’s local time</caption>
                <colgroup>
                  <col />
                  <col className="w-[10.5rem] md:w-[var(--amount)]" />
                </colgroup>
                <tbody>
                  {days.map((d) => (
                    <tr key={d.dow} className={d.isToday ? 'is-today' : ''}>
                      <th scope="row">
                        {d.name}
                        {d.isToday && <span className="ml-2.5 text-[15px] font-semibold text-link">Today</span>}
                      </th>
                      <td className={`tnum ${d.open ? '' : 'text-ink-muted'}`}>{d.open ? `${d.opens} – ${d.closes}` : 'Closed'}</td>
                    </tr>
                  ))}
                  {closures.map((b) => (
                    <tr key={b.id}>
                      <th scope="row">
                        <span className="tnum">{formatDateKey(b.blocked_date, 'short')}</span>
                        {b.reason && <span className="block break-words text-[15px] text-ink-muted">{b.reason}</span>}
                      </th>
                      <td className="text-ink-muted">Closed</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {!loading && (address || phone || email) && (
              <dl className="entries entries-wide">
                {address && (
                  <div>
                    <dt>Office</dt>
                    <dd>
                      <span className="block break-words">{address}</span>
                      <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="link -mb-2 inline-flex min-h-[44px] items-center text-[16px]">
                        Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                )}
                {phone && (
                  <div>
                    <dt>Telephone</dt>
                    <dd>
                      <a href={telHref(phone)} className="tnum -my-2.5 inline-block py-2.5 underline-offset-4 hover:underline" aria-label={`Call ${phone}`}>
                        {phone}
                      </a>
                    </dd>
                  </div>
                )}
                {email && (
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${email}`} className="-my-2.5 inline-block py-2.5 underline-offset-4 hover:underline">
                        <EmailText email={email} />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
