import { useState } from 'react'

type Category = 'All' | 'Design' | 'Dev' | 'Writing'

const PROJECTS = [
  {
    title: 'Personal Website v3',
    description: '你正在看的这个网站 — 像素风桌面设计系统 + React 实现。',
    tags: ['React', 'Design System'],
    category: 'Dev' as Category,
    color: '#A7D8FF',
    height: 'h-48',
    rotate: '-rotate-[1deg]',
    link: '#',
  },
  {
    title: '项目二',
    description: '一款帮助用户更好进行自我反思的应用，提供引导式问题与个人 AI 洞察。',
    tags: ['UX/UI', 'Mobile'],
    category: 'Design' as Category,
    color: '#F8D66D',
    height: 'h-64',
    rotate: 'rotate-[1.5deg]',
    link: '#',
  },
  {
    title: '项目三',
    description: '基于 AI 的美食和地点推荐播放列表生成器。',
    tags: ['Dev', 'AI'],
    category: 'Dev' as Category,
    color: '#FFB4A3',
    height: 'h-40',
    rotate: '-rotate-[0.5deg]',
    link: '#',
  },
  {
    title: '项目四',
    description: 'Chrome 扩展程序，用于管理个人数据并提升网络追踪透明度。',
    tags: ['Dev', 'Extension'],
    category: 'Dev' as Category,
    color: '#B5C4FF',
    height: 'h-56',
    rotate: 'rotate-[1deg]',
    link: '#',
  },
  {
    title: '设计系统思考',
    description: '一篇关于设计系统演变及其对现代产品开发速度影响的文章。',
    tags: ['Writing'],
    category: 'Writing' as Category,
    color: '#93D2A2',
    height: 'h-48',
    rotate: '-rotate-[1.2deg]',
    link: '#',
  },
]

const FILTERS: Category[] = ['All', 'Design', 'Dev', 'Writing']

export default function Works() {
  const [active, setActive] = useState<Category>('All')

  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === active)

  return (
    <main className="max-w-7xl mx-auto px-10 pt-32 pb-24 min-h-screen relative z-10">

      {/* Header */}
      <header className="mb-12 flex flex-col items-center gap-6 pb-8 text-center">
        <div>
          <h1
            className="text-[48px] font-bold mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Works
          </h1>
          <p className="text-muted">A collection of things I've built and designed.</p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={[
                'px-6 py-2 text-sm rounded-full transition-all',
                f === active
                  ? 'bg-blue text-white'
                  : 'bg-transparent border border-border text-muted hover:bg-bg-dim',
              ].join(' ')}
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      {/* Masonry grid */}
      <div
        style={{
          columnCount: 1,
          columnGap: '2rem',
        }}
        className="md:[column-count:2] lg:[column-count:3]"
      >
        {filtered.map((project) => (
          <div
            key={project.title}
            className={`mb-8 bg-surface border border-border overflow-hidden transition-all ${project.rotate} hover:translate-y-[-8px] hover:rotate-0 hover:shadow-lg`}
            style={{ breakInside: 'avoid', borderRadius: 8 }}
          >
            <div className={`w-full ${project.height}`} style={{ backgroundColor: project.color }} />
            <div className="p-6">
              <h3 className="text-[15px] font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                {project.title}
              </h3>
              <p className="text-muted text-[13px] mb-6 leading-relaxed">{project.description}</p>
              <div className="flex justify-between items-center border-t border-border pt-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-bg-dim text-muted px-2 py-1 text-[10px] rounded-full border border-border"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="text-blue text-[13px] font-bold hover:underline shrink-0 ml-4"
                >
                  View →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sticky mini footer bar */}
      <div
        className="fixed bottom-0 left-0 w-full h-8 flex justify-between items-center px-4 border-t border-border"
        style={{ backgroundColor: '#f0eee7', fontFamily: 'var(--font-mono)', fontSize: 12, color: '#6B7280', zIndex: 50 }}
      >
        <span>© 2024 YIYI PORTFOLIO. ALL RIGHTS RESERVED.</span>
        <span>Status: Stable</span>
      </div>
    </main>
  )
}
