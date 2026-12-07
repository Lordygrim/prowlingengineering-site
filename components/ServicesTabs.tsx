'use client'

import { useState } from 'react'
import { HOME_TABS } from '@/lib/site'

export default function ServicesTabs() {
  const [activeId, setActiveId] = useState(HOME_TABS[0].id)
  const tab = HOME_TABS.find((t) => t.id === activeId) ?? HOME_TABS[0]

  return (
    <section style={{ background: 'var(--navy)', color: '#fff' }}>
      <div className="wrap py-20">
        <h2 className="text-4xl md:text-5xl font-bold">What we build</h2>
        <p className="mt-4 text-sm md:text-base font-semibold tracking-wider">
          At Prowling Engineering, we deliver dependable engineering services across civil works, communications and clean energy.
        </p>

        <div
          role="tablist"
          aria-label="What we build"
          className="mt-10 grid"
          style={{ gridTemplateColumns: `repeat(${HOME_TABS.length}, minmax(0, 1fr))` }}
        >
          {HOME_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={t.id === tab.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setActiveId(t.id)}
              className="svc-tab"
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          key={tab.id}
          role="tabpanel"
          id={`panel-${tab.id}`}
          aria-labelledby={`tab-${tab.id}`}
          className="s1 px-4 md:px-8 pt-10 pb-4"
          style={{ color: '#C9D3E3' }}
        >
          {tab.intro && <p className="text-sm leading-7 mb-6">{tab.intro}</p>}

          {tab.list === 'numbered' ? (
            tab.items.map((item, i) => (
              <div key={item.heading} className="mb-8 last:mb-0">
                <h3 className="uppercase text-[15px] tracking-wide text-white">
                  {i + 1}. {item.heading}
                </h3>
                <p className="mt-3 text-sm leading-7">{item.text}</p>
              </div>
            ))
          ) : (
            <ul className="list-disc pl-6 space-y-3 text-sm leading-7">
              {tab.items.map((item) => (
                <li key={item.heading}>
                  <span className="text-white font-semibold">{item.heading}:</span> {item.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
