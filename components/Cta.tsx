import Link from 'next/link'
import WorkingProcess from './WorkingProcess'

type CtaProps = { text?: string; showProcess?: boolean }

export default function Cta({ text = 'Ready to start your project?', showProcess = false }: CtaProps) {
  return (
    <section className="panel">
      <div className="bar" />
      {showProcess && <WorkingProcess />}
      <div className={showProcess ? 'border-t ln' : undefined}>
        <div className="wrap py-16 flex flex-wrap items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-bold">{text}</h2>
            <p className="mt-3 mut">Tell us what you need built. We reply within one business day.</p>
          </div>
          <Link href="/contact" className="btn teal">Get a quote</Link>
        </div>
      </div>
    </section>
  )
}
