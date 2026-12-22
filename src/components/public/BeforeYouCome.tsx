/** What to bring to the meeting. Edit the list here: one title and one short line for each item. */
const ITEMS = [
  { title: 'Last year’s return', body: 'The full copy, with every page and schedule.' },
  { title: 'Income forms', body: 'Every form you received this year for wages, contract work, interest or other income.' },
  { title: 'Business expenses', body: 'Receipts, or a one-page summary with a total for each kind of expense.' },
  { title: 'Photo ID', body: 'A driver’s license, a passport or another government ID.' },
  { title: 'Tax letters', body: 'Any letter you want to ask about, with all of its pages.' },
  { title: 'Your questions', body: 'Write them down as you think of them, so none is forgotten.' },
]

export function BeforeYouCome() {
  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-[64px] border-y border-line bg-band lg:scroll-mt-[76px]">
      <div className="sheet sheet-md">
        <div className="sheet-row">
          <div className="py-16 sm:py-20 md:pr-8 lg:py-28 xl:pr-10">
            <h2 id="before-title" className="h-section">
              What to bring
            </h2>
            <p className="mt-4 max-w-[34rem] text-ink-muted">Bring what you have from this list. If something is missing, say so at the meeting.</p>
            <ul className="cover-sheet">
              {ITEMS.map((i) => (
                <li key={i.title}>
                  <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden="true" focusable="false">
                    <rect x="1" y="1" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M6 12.5l4.2 4.2L18.5 7" fill="none" stroke="currentColor" strokeWidth="2.25" />
                  </svg>
                  <div className="min-w-0">
                    <h3 className="text-[19px] font-medium leading-[1.3] lg:text-[21px]">{i.title}</h3>
                    <p className="mt-1 text-[16px] leading-[1.5] text-ink-muted">{i.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="sheet-amount pb-16 md:self-end md:pb-20 lg:pb-28">
            <div className="border-t border-ink pt-4">
              <h3 className="text-[19px] font-medium">Keep these off the form</h3>
              <p className="mt-2 text-[16px] leading-[1.55] text-ink-muted">
                Please don’t send Social Security numbers, account numbers or tax documents through this website. Bring them to the meeting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
