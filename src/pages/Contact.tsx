const SIDE_NAV = [
  { icon: 'folder', label: 'Files', href: '#' },
  { icon: 'inventory_2', label: 'Music', href: '#' },
  { icon: 'terminal', label: 'Logs', href: '#' },
  { icon: 'mail', label: 'Contact', href: '#', active: true },
]

const CONTACTS = [
  {
    icon: 'chat_bubble',
    label: 'WeChat',
    bg: '#07C160',
    right: (
      <div
        className="w-12 h-12 flex items-center justify-center text-[10px] text-center"
        style={{
          border: '2px dotted #1c1c18',
          backgroundColor: '#FAF7F0',
          fontFamily: 'var(--font-mono)',
          color: '#6B7280',
          lineHeight: 1.2,
        }}
      >
        QR<br />Code
      </div>
    ),
  },
  {
    icon: 'code',
    label: 'GitHub',
    bg: '#181717',
    right: (
      <a
        href="https://github.com/yourusername"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-1 hover:underline"
        style={{ fontFamily: 'var(--font-mono)', color: '#2F6BFF', fontSize: 12 }}
      >
        @yiyi <span className="material-symbols-outlined text-[16px]">open_in_new</span>
      </a>
    ),
  },
  {
    icon: 'menu_book',
    label: '小红书',
    bg: '#FF2442',
    right: (
      <a
        href="#"
        className="flex items-center gap-1 hover:underline"
        style={{ fontFamily: 'var(--font-mono)', color: '#FF6B4A', fontSize: 12 }}
      >
        @yiyi <span className="material-symbols-outlined text-[16px]">open_in_new</span>
      </a>
    ),
  },
]

export default function Contact() {
  return (
    <div className="flex min-h-screen pt-16" style={{ backgroundColor: '#FAF7F0' }}>

      {/* Side nav (desktop only) */}
      <aside
        className="fixed left-0 top-16 h-full w-64 hidden lg:flex flex-col p-4 gap-8 z-40"
        style={{
          backgroundColor: '#FAF7F0',
          borderRight: '4px solid #e5e2db',
        }}
      >
        <div className="mb-2">
          <div className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Yiyi
          </div>
          <div className="text-xs text-blue" style={{ fontFamily: 'var(--font-mono)' }}>
            Online
          </div>
        </div>
        <nav className="flex flex-col gap-2">
          {SIDE_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={[
                'flex items-center p-2 rounded text-sm transition-all hover:translate-x-1',
                item.active
                  ? 'bg-blue text-white border-b-2 border-blue-dark'
                  : 'text-muted hover:bg-bg-dim',
              ].join(' ')}
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <span className="material-symbols-outlined mr-2 text-[18px]">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="mt-auto pixel-border text-white text-sm p-3 w-full text-center"
          style={{ backgroundColor: '#2F6BFF', fontFamily: 'var(--font-mono)' }}
        >
          New Project
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-grow flex flex-col items-center justify-start pt-12 pb-16 px-6 lg:pl-72 w-full">
        <div className="w-full max-w-[560px] flex flex-col gap-8">

          {/* Top icon + heading */}
          <div className="flex flex-col items-center text-center">
            <div
              className="w-[80px] h-[80px] mb-6 flex items-center justify-center text-white"
              style={{
                backgroundColor: '#2F6BFF',
                border: '2px solid #1c1c18',
                boxShadow: '4px 4px 0 0 #1c1c18',
                borderRadius: '12px',
              }}
            >
              <span className="material-symbols-outlined text-[48px]">auto_awesome</span>
            </div>
            <h1
              className="text-[40px] font-bold leading-tight mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Let's connect.
            </h1>
            <p className="text-muted">Reach out via the channels below or drop a direct message.</p>
          </div>

          {/* Contact cards */}
          <div className="flex flex-col gap-4">
            {CONTACTS.map((c) => (
              <div key={c.label} className="neo-card p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded"
                    style={{ backgroundColor: c.bg, border: '2px solid #1c1c18' }}
                  >
                    <span className="material-symbols-outlined text-white text-[20px]">
                      {c.icon}
                    </span>
                  </div>
                  <span className="font-bold text-lg" style={{ fontFamily: 'var(--font-display)' }}>
                    {c.label}
                  </span>
                </div>
                {c.right}
              </div>
            ))}
          </div>

          {/* Contact form */}
          <div className="neo-card p-6 relative">
            <div
              className="absolute -top-3 left-4 text-white text-xs px-3 py-1"
              style={{
                backgroundColor: '#2F6BFF',
                border: '2px solid #1c1c18',
                fontFamily: 'var(--font-mono)',
              }}
            >
              Direct Message
            </div>
            <form className="flex flex-col gap-4 mt-2">
              <input
                type="text"
                placeholder="Name"
                className="w-full p-4 focus:outline-none transition-all"
                style={{
                  backgroundColor: '#FAF7F0',
                  border: '2px solid #1c1c18',
                  fontFamily: 'var(--font-body)',
                }}
                onFocus={(e) => (e.currentTarget.style.boxShadow = '4px 4px 0 0 #2F6BFF')}
                onBlur={(e) => (e.currentTarget.style.boxShadow = 'none')}
              />
              <textarea
                placeholder="Message"
                rows={3}
                className="w-full p-4 focus:outline-none transition-all resize-none"
                style={{
                  backgroundColor: '#FAF7F0',
                  border: '2px solid #1c1c18',
                  fontFamily: 'var(--font-body)',
                }}
                onFocus={(e) => (e.currentTarget.style.boxShadow = '4px 4px 0 0 #2F6BFF')}
                onBlur={(e) => (e.currentTarget.style.boxShadow = 'none')}
              />
              <button
                type="button"
                className="w-full text-white px-6 py-4 flex items-center justify-center gap-2 transition-all active:translate-y-1 active:translate-x-1"
                style={{
                  backgroundColor: '#2F6BFF',
                  border: '2px solid #1c1c18',
                  boxShadow: '4px 4px 0 0 #1c1c18',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                }}
                onMouseDown={(e) => {
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translate(4px, 4px)'
                }}
                onMouseUp={(e) => {
                  e.currentTarget.style.boxShadow = '4px 4px 0 0 #1c1c18'
                  e.currentTarget.style.transform = ''
                }}
              >
                Send a message →
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Status bar footer */}
      <div
        className="fixed bottom-0 w-full h-8 flex justify-between items-center px-4 border-t border-border z-50"
        style={{ backgroundColor: '#f0eee7', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#6B7280' }}
      >
        <span>© 2024 YIYI V1.0. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-4">
          <span>Status: Stable</span>
          <span>Uptime: 99.9%</span>
        </div>
      </div>
    </div>
  )
}
