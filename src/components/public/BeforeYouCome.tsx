/** What to bring to the meeting. Edit the list here: one title and one short line for each item. */
const ITEMS = [
  { title: 'Last year’s return', body: 'The full copy, with every page and schedule.' },
  { title: 'Income forms', body: 'Every form you received this year for wages, contract work, interest or other income.' },
  { title: 'Business expenses', body: 'Receipts, or a one-page summary with a total for each kind of expense.' },
  { title: 'Photo ID', body: 'A driver’s license, a passport or another government ID.' },
  { title: 'Tax letters', body: 'Any letter you want to ask about, with all of its pages.' },
  { title: 'Your questions', body: 'Write them down as you think of them, so none is forgotten.' },
]

/** A printed box, ticked by hand: the stroke starts inside and runs past the corner. */
function TickedBox() {
  return (
    <svg viewBox="0 0 30 30" className="-mr-1 -mt-1 h-[30px] w-[30px] shrink-0" aria-hidden="true" focusable="false">
      <rect x="1" y="7" width="20" height="20" fill="none" stroke="rgb(var(--control))" strokeWidth="1.5" />
      <path d="M5.5 16.5c2 1.6 3.6 3.6 4.9 6.2C14.2 14.5 19.5 7.8 27.5 2.5" fill="none" stroke="rgb(var(--primary))" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BeforeYouCome() {
  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-[64px] border-y border-line bg-band lg:scroll-mt-[76px]">
      <div className="sheet sheet-md py-16 sm:py-20 lg:py-28">
        <div className="sheet-row">
          <div className="md:pr-8 xl:pr-10">
            <h2 id="before-title" className="h-section">
              What to bring
            </h2>
            <p className="mt-5 max-w-[36rem] text-pretty text-ink-muted">Bring what you have from this list. If something is missing, say so at the meeting.</p>
          </div>
          <div className="mt-10 md:col-start-1 md:pr-8 lg:mt-14 xl:pr-10">
            <ul className="cover-sheet">
              {ITEMS.map((i) => (
                <li key={i.title}>
                  <TickedBox />
                  <div className="min-w-0">
                    <h3 className="text-[19px] font-medium leading-[1.3] lg:text-[21px]">{i.title}</h3>
                    <p className="mt-1 text-pretty text-[16px] leading-[1.5] text-ink-muted">{i.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="sheet-amount mt-10 md:col-start-2 lg:mt-14">
            <div className="border-t-2 border-ink pt-4">
              <h3 className="text-balance text-[19px] font-medium leading-[1.25]">Keep these off the form</h3>
              <p className="mt-2 text-pretty text-[16px] leading-[1.55] text-ink-muted">
                Please don’t send Social Security numbers, account numbers or tax documents through this website. Bring them to the meeting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
