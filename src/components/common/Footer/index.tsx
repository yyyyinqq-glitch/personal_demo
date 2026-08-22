export default function Footer() {
  return (
    <footer
      className="w-full flex flex-col md:flex-row justify-between items-center gap-4 px-8 py-6"
      style={{ borderTop: '2px solid #1c1c18', backgroundColor: '#FAF7F0' }}
    >
      <div
        className="text-sm"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        © {new Date().getFullYear()} Yiyi. All rights reserved.
      </div>
      <div className="flex gap-6">
        {[
          { label: 'GitHub', href: 'https://github.com/yourusername' },
          { label: '小红书', href: '#' },
          { label: 'WeChat', href: '#' },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-bold hover:text-blue transition-colors"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  )
}
