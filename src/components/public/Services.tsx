import { Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { ServiceName } from '@/components/ServiceName'

/** The service a new client starts with (it is always listed first when the owner keeps it). */
const START_HERE = 'New Client Consultation'

/**
 * The statement of account: one ruled line per service, minutes in their own column, and the fee in the
 * amount column that runs down the page, closed by a double rule. Every line comes from the services table.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()
  const loading = setup === 'loading'

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-[64px] lg:scroll-mt-[76px]">
      <div className={`sheet py-16 sm:py-20 lg:py-28 ${!loading && services.length === 0 ? 'sheet-md' : ''}`}>
        <div className="pr-[calc(var(--amount)+1rem)] md:pr-[calc(var(--amount)+2rem)]">
          <h2 id="services-title" className="h-section">
            Services and fees
          </h2>
          <p className="mt-4 max-w-[34rem] text-ink-muted">One line for each meeting: what it covers, how long it takes and what it costs.</p>
        </div>

        {loading ? (
          <div className="mt-10 lg:mt-14" aria-busy="true">
            <span className="sr-only" role="status">
              Loading the services…
            </span>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="grid h-[104px] grid-cols-[minmax(0,1fr)_var(--amount)] items-center border-t border-line" aria-hidden="true">
                <div className="skeleton mr-6 h-7 max-w-[22rem]" />
                <div className="skeleton ml-6 h-7" />
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="mt-10 border-t border-ink pt-6 lg:mt-14">
            <p>{setup !== 'ready' ? 'The list of services will appear here soon.' : 'No services are open for online booking right now.'}</p>
            {phone && (
              <a href={telHref(phone)} className="btn-secondary mt-4">
                <Phone size={16} aria-hidden="true" /> Call {phone} to book
              </a>
            )}
          </div>
        ) : (
          <>
            <table className="statement mt-10 lg:mt-14">
              <caption className="sr-only">Services, with the length and the fee of each meeting</caption>
              <colgroup>
                <col />
                <col className="hidden md:table-column md:w-[6.5rem]" />
                <col className="w-[var(--amount)]" />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">Description</th>
                  <th scope="col" className="hidden pr-6 text-right md:table-cell lg:pr-8">
                    Minutes
                  </th>
                  <th scope="col" className="text-right">
                    Fee
                  </th>
                </tr>
              </thead>
              <tbody>
                {services.map((s) => (
                  <tr key={s.id}>
                    <th scope="row" className="py-5 pr-4 md:py-7 md:pr-8">
                      <span className="statement-name">
                        <ServiceName name={s.name} />
                      </span>
                      {s.description && <span className="mt-1.5 block max-w-[35rem] break-words text-[16px] leading-[1.55] text-ink-muted">{s.description}</span>}
                      <span className="tnum mt-2 block text-[15px] text-ink md:hidden">{s.duration_minutes} minutes</span>
                    </th>
                    <td className="tnum hidden py-7 pr-6 text-right text-[20px] leading-[1.4] text-ink md:table-cell lg:pr-8">{s.duration_minutes}</td>
                    <td className="py-5 pl-3.5 md:py-7 md:pl-6 xl:pl-8">
                      <div className="flex flex-col gap-3 md:flex-row-reverse md:items-start md:justify-between">
                        <span className="statement-fee">{formatFee(s.price) ?? 'On request'}</span>
                        <button type="button" onClick={() => requestBooking({ serviceId: s.id })} className="statement-book md:-mt-1.5" aria-label={`Book ${s.name}`}>
                          Book
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="double-rule" aria-hidden="true" />
            {services.length > 1 && services[0].name === START_HERE && (
              <p className="mt-6 pr-[calc(var(--amount)+1rem)] text-ink-muted md:pr-[calc(var(--amount)+2rem)]">
                Not sure which line is yours? Start with the {START_HERE}.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  )
}
