import Image from 'next/image'
import { HOME_TABS } from '@/lib/site'
import { serviceImage } from '@/lib/images'

// Services page: every item under Civil Engineering, ICT and Clean Energy as a row with
// a picture on one side and the tile on the other, alternating sides.
// Content comes from lib/site.ts (HOME_TABS). Photos go in public/images/services/.
export default function ServiceGroups() {
  return (
    <div className="space-y-20">
      {HOME_TABS.map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`}>
          <h2 id={`group-${group.id}`} className="text-2xl md:text-3xl font-bold">
            {group.label}
          </h2>
          <div className="w-12 h-1.5 mt-3 mb-10" style={{ background: 'var(--teal)' }} />
          <div className="space-y-12">
            {group.items.map((item, i) => {
              const src = serviceImage(item.heading, group.id)
              const flip = i % 2 === 1
              return (
                <article key={item.heading} className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
                  <div className={`svc-media ${flip ? 'md:order-2' : ''}`}>
                    <Image
                      src={src}
                      alt={item.heading}
                      fill
                      sizes="(min-width: 768px) 45vw, 100vw"
                      className="object-cover"
                      unoptimized={src.endsWith('.svg')}
                    />
                  </div>
                  <div className={`tile ${flip ? 'md:order-1' : ''}`}>
                    <div className="w-10 h-1.5 mb-5" style={{ background: 'var(--teal)' }} />
                    <h3 className="text-xl font-semibold">{item.heading}</h3>
                    <p className="mut mt-3 leading-relaxed">{item.text}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
