import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Works', to: '/works' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  return (
    <nav
      className="fixed top-0 w-full z-50 flex justify-between items-center px-8 h-16"
      style={{
        backgroundColor: '#FAF7F0',
        borderBottom: '2px solid #1c1c18',
      }}
    >
      <NavLink to="/" className="font-display font-bold text-xl tracking-tight text-text">
        Yiyi.
      </NavLink>

      <div className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              [
                'text-sm font-medium transition-colors',
                isActive ? 'text-blue font-bold' : 'text-muted hover:text-text',
              ].join(' ')
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      <a
        href="/assets/resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="text-sm font-medium border-2 border-text px-4 py-1.5 transition-colors hover:bg-text hover:text-bg"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Resume
      </a>
    </nav>
  )
}
