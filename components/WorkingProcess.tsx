import type { ReactNode } from 'react'

const NAVY = '#1B2A47'
const TEAL = '#1FD1C1'

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 64 64"
      fill="none"
      stroke={NAVY}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

const STEPS: { label: string; icon: ReactNode }[] = [
  {
    label: 'General analysis',
    icon: (
      <Icon>
        <rect x="6" y="10" width="44" height="34" rx="3" />
        <path d="M22 54h12M28 44v10" />
        <path d="M14 36V28M22 36V20M30 36V26" />
        <circle cx="43" cy="38" r="9" fill="var(--soft)" stroke={TEAL} />
        <path d="M50 45l9 9" stroke={TEAL} />
      </Icon>
    ),
  },
  {
    label: 'Work contract',
    icon: (
      <Icon>
        <path d="M14 6h26l10 10v42H14z" />
        <path d="M40 6v10h10M22 24h20M22 32h20" />
        <path d="M22 46c3-7 5 4 8-2s4 4 8-1" stroke={TEAL} />
      </Icon>
    ),
  },
  {
    label: 'Structure design',
    icon: (
      <Icon>
        <circle cx="32" cy="14" r="3" />
        <path d="M32 17L17 54M32 17l15 37" />
        <path d="M24 38h16" stroke={TEAL} />
        <path d="M8 58h48" />
      </Icon>
    ),
  },
  {
    label: 'Project planning & execution',
    icon: (
      <Icon>
        <rect x="6" y="8" width="52" height="48" rx="3" />
        <rect x="14" y="17" width="20" height="7" rx="3.5" stroke={TEAL} />
        <rect x="24" y="29" width="26" height="7" rx="3.5" />
        <rect x="18" y="41" width="18" height="7" rx="3.5" stroke={TEAL} />
      </Icon>
    ),
  },
  {
    label: 'Project handover',
    icon: (
      <Icon>
        <circle cx="20" cy="32" r="11" />
        <circle cx="20" cy="32" r="3.5" stroke={TEAL} />
        <path d="M31 32h26" />
        <path d="M46 32v9M54 32v6" stroke={TEAL} />
      </Icon>
    ),
  },
]

export default function WorkingProcess() {
  return (
    <div className="wrap pt-16 pb-14">
      <h2 className="text-3xl md:text-4xl font-bold text-center">Our working process</h2>
      <p className="mut mt-3 text-center">How we take a project from the first conversation to handover.</p>
      <ol className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-12 list-none p-0">
        {STEPS.map((step, i) => (
          <li key={step.label} className="flex flex-col items-center text-center">
            {step.icon}
            <span className="mt-5 text-3xl font-bold" style={{ color: 'var(--deep)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="mt-2 font-semibold max-w-[11rem]">{step.label}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
