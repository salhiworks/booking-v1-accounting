import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { images } from '@/data/images'
import { todayStatus } from '@/lib/openStatus'
import { mapsHref, telHref } from '@/lib/links'
import { scrollThenFocus } from '@/lib/scrollFocus'

/** "Open today 9:00 AM – 5:00 PM" → the entry's label and its figure; "Closed now · Opens …" → the same two parts. */
function splitStatus(status: string): { label: string; figure: string } {
  const open = status.match(/^(Open today) (.+)$/)
  if (open) return { label: open[1], figure: open[2] }
  const [label, figure] = status.split(' · ')
  return figure ? { label, figure } : { label: 'Today', figure: label }
}

/** A large headline, the day's entries in the amount column, and one wide, low desk photo laid across both. */
export function Hero() {
  const { setup, hours, blocked, timeZone } = useBusiness()
  const { phone, address } = useBusinessIdentity()
  const status = todayStatus(hours, blocked, timeZone)
  const today = status ? splitStatus(status) : null

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-24">
      <div className="sheet sheet-md pb-10 md:pb-0">
        <div className="hero-grid">
          <div className="pb-9 pt-10 [grid-area:text] md:pb-14 md:pr-8 md:pt-16 lg:pb-16 lg:pt-20">
            <h1 id="hero-title" className="hero-title">
              Tax returns and bookkeeping, <span className="whitespace-nowrap">by appointment.</span>
            </h1>
            <p className="mt-6 max-w-[33rem] text-pretty text-[17px] text-ink-muted lg:mt-8 lg:text-[19px]">
              Every meeting is listed with its length and its fee. Choose one, ask for a time, and bring your papers with you.
            </p>
            <a
              href="#book"
              onClick={(e) => {
                const book = document.getElementById('book')
                if (!book) return
                e.preventDefault()
                scrollThenFocus(book, document.getElementById('book-title'))
              }}
              className="btn-primary mt-8 h-[54px] w-full px-8 text-[17px] sm:w-auto"
            >
              Book an appointment
            </a>
          </div>

          <div className="sheet-amount pt-8 [grid-area:amount] md:self-end md:pb-14 md:pt-0 lg:pb-16">
            {setup === 'loading' ? (
              <div className="skeleton h-[190px]" aria-hidden="true" />
            ) : (
              <dl className="entries">
                {today && (
                  <div>
                    <dt>{today.label}</dt>
                    <dd className="tnum">{today.figure}</dd>
                  </div>
                )}
                {phone && (
                  <div>
                    <dt>Telephone</dt>
                    <dd className="tnum">
                      <a href={telHref(phone)} className="-my-2.5 inline-flex min-h-[44px] items-center underline-offset-4 hover:underline" aria-label={`Call ${phone}`}>
                        {phone}
                      </a>
                    </dd>
                  </div>
                )}
                {address && (
                  <div>
                    <dt>Office</dt>
                    <dd className="break-words">
                      <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="inline-block min-h-[44px] leading-snug underline-offset-4 hover:underline">
                        {address}
                        <span className="sr-only"> (opens Google Maps in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </div>

          <picture className="relative z-[1] -mx-4 block [grid-area:photo] sm:-mx-6 md:mx-0">
            <source media="(max-width: 767px)" srcSet={images.heroPhone.srcSet} sizes="100vw" width={images.heroPhone.width} height={images.heroPhone.height} />
            <img
              src={images.hero.src}
              srcSet={images.hero.srcSet}
              sizes="(min-width: 1216px) 1152px, 100vw"
              width={images.hero.width}
              height={images.hero.height}
              alt={images.hero.alt}
              fetchPriority="high"
              className="block h-auto w-full"
            />
          </picture>
        </div>
      </div>
    </section>
  )
}
