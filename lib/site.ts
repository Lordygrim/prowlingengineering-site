export const SITE = {
  name: 'Prowling Engineering',
  // ===== EDIT YOUR DETAILS HERE =====
  phone: '+254 720465901',
  email: 'info@prowlingengineering.com',
  address: 'Sharp Centre Complex, Muthaiga, Ground floor',
  hours: 'Mon–Fri, 8:00 AM–6:00 PM',
}

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About us' },
  { href: '/ehs', label: 'EHS' },
  { href: '/contact', label: 'Contact' },
]

// Used by the home page "What we build" tabs AND the Services page groups.
export type TabItem = { heading: string; text: string }
export type ServiceTab = {
  id: string
  label: string
  intro?: string
  list: 'numbered' | 'bullets'
  items: TabItem[]
}

export const HOME_TABS: ServiceTab[] = [
  {
    id: 'civil',
    label: 'Civil Engineering',
    list: 'numbered',
    items: [
      { heading: 'Water and sewerage infrastructure', text: 'We plan and build water supply and sewer infrastructure, from pipelines and connections to the civil works around them, with quality checks at every stage.' },
      { heading: 'Road works', text: 'We deliver road construction and rehabilitation, including drainage, culverts and surfacing, built to specification and to agreed timelines.' },
      { heading: 'Building and electrical works', text: 'We construct commercial and industrial buildings and carry out the electrical installation that goes with them, under one team and one schedule.' },
      { heading: 'Smart water meters', text: 'We supply and install smart water meters that record consumption automatically, helping utilities and property owners track usage, detect leaks and bill accurately.' },
      { heading: 'Smart power meters', text: 'We supply and install smart power meters that report electricity use remotely, giving utilities and customers accurate, timely readings and better control of energy costs.' },
    ],
  },
  {
    id: 'ict',
    label: 'Information, Communication & Technology (ICT)',
    list: 'bullets',
    intro: 'We provide fibre optic networks and ICT infrastructure for residential, commercial and industrial clients, designed for reliable, high-speed connectivity.',
    items: [
      { heading: 'Fibre optic network construction', text: 'We design and build fibre optic networks that deliver high-speed internet connectivity, tailored to each client\'s site.' },
      { heading: 'ICT infrastructure', text: 'We design and install structured cabling, racks, routers, switches and the supporting hardware that keeps systems running.' },
      { heading: 'Telecommunications sites', text: 'We build towers and radio sites that extend coverage to communities and businesses.' },
    ],
  },
  {
    id: 'energy',
    label: 'Clean Energy',
    list: 'numbered',
    items: [
      { heading: 'Solar installations', text: 'We design, supply and install rooftop and ground-mounted solar systems for homes, businesses and institutions.' },
      { heading: 'Hybrid power systems', text: 'We combine solar, battery storage and grid or generator supply so that critical loads stay on when the grid does not.' },
      { heading: 'Commissioning and support', text: 'Every system is tested and commissioned by our engineers, with clear handover documentation for your team.' },
    ],
  },
]
