const TAGS = [
  { label: 'Design Systems', color: 'bg-sticky-yellow', rotate: '-rotate-2' },
  { label: 'Specialty Coffee', color: 'bg-sticky-pink', rotate: 'rotate-1' },
  { label: 'Lo-fi Music', color: 'bg-sticky-blue', rotate: '-rotate-1' },
  { label: 'Typography', color: 'bg-sticky-green', rotate: 'rotate-2' },
  { label: 'CSS Art', color: 'bg-surface', rotate: '' },
  { label: 'Bouldering', color: 'bg-sticky-yellow', rotate: 'rotate-1' },
  { label: 'Mechanical Keyboards', color: 'bg-sticky-blue', rotate: '-rotate-2' },
]

const JOURNEY = [
  {
    period: '2024 - PRESENT',
    role: 'Frontend Developer',
    company: '你的公司',
    description: '负责产品前端开发，参与设计系统建设，推动用户体验提升。',
  },
  {
    period: '2022 - 2024',
    role: 'UX / Product Design',
    company: '另一家公司',
    description: '主导多个 0→1 产品的 UX 设计，从用研到高保真交付全流程。',
  },
  {
    period: '2018 - 2022',
    role: '本科 · 计算机科学',
    company: '某大学',
    description: '系统学习计算机基础，参与多个开源项目和校内产品孵化。',
  },
]

export default function About() {
  return (
    <main className="relative z-10 pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto min-h-screen">

      {/* Top: Asymmetric layout */}
      <div className="flex flex-col md:flex-row gap-12 items-start mb-24">

        {/* Left ~55% */}
        <div className="w-full md:w-[55%]">
          <h1
            className="text-[48px] font-bold leading-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Hi, I'm Yiyi.
          </h1>
          <div className="text-lg space-y-4 mb-6 leading-relaxed">
            <p>
              I'm a developer and designer who loves crafting meaningful interactions and bringing
              fun ideas to life.
            </p>
            <p>
              While I value the aesthetic and emotional aspects of design, my recent work has
              centered on building clean, performant interfaces that feel good to use.
            </p>
            <p>
              I care deeply about the small details — the kind that most people never consciously
              notice, but would definitely miss.
            </p>
          </div>
          <p
            className="text-muted text-sm uppercase tracking-wide font-medium"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Developer · Designer · Creative Coder
          </p>
        </div>

        {/* Right ~40% — Status Board */}
        <div
          className="w-full md:w-[40%] md:ml-auto md:mt-12 bg-surface p-6 hard-shadow"
          style={{ border: '2px solid #1c1c18' }}
        >
          <h2
            className="text-xl font-bold mb-6 pb-2"
            style={{ fontFamily: 'var(--font-display)', borderBottom: '2px solid #1c1c18' }}
          >
            Status Board // Currently
          </h2>
          <div className="space-y-5">
            {[
              { emoji: '📖', label: 'Reading', value: '《代码整洁之道》' },
              { emoji: '🛠️', label: 'Building', value: 'Personal website v3' },
              { emoji: '🎧', label: 'Listening', value: 'French Indie Pop' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-2 border-b border-border pb-4 last:border-b-0 last:pb-0">
                <div
                  className="flex items-center gap-2 text-sm font-semibold text-muted uppercase tracking-wider"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span>{item.emoji}</span> {item.label}
                </div>
                <span
                  className="inline-block px-3 py-1 bg-bg-dim border border-border text-sm font-medium w-fit"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mid: Tag cloud */}
      <div className="mb-24">
        <h2
          className="text-[24px] font-bold mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          A few things about me
        </h2>
        <div className="flex flex-wrap gap-4">
          {TAGS.map((tag) => (
            <span
              key={tag.label}
              className={`px-5 py-2.5 ${tag.color} border-2 border-text font-semibold hard-shadow ${tag.rotate}`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom: Journey timeline */}
      <div>
        <h2
          className="text-[24px] font-bold mb-10"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Journey
        </h2>
        <div className="relative pl-8 space-y-12" style={{ borderLeft: '2px solid #1c1c18', marginLeft: '0.75rem' }}>
          {JOURNEY.map((entry, i) => (
            <div key={i} className="relative">
              <div
                className="absolute top-1.5 w-4 h-4 border-2 border-text"
                style={{
                  left: '-2.6rem',
                  backgroundColor: i === 0 ? '#2F6BFF' : '#ffffff',
                }}
              />
              <div
                className="text-sm font-bold text-muted mb-2 tracking-wider"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {entry.period}
              </div>
              <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                {entry.role}
                <span className="text-blue ml-2 font-medium text-base">@ {entry.company}</span>
              </h3>
              <p className="text-muted max-w-2xl leading-relaxed">{entry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
