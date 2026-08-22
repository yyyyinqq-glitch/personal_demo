import { Link } from 'react-router-dom'
import CursorGrid from '../../cursorgrid'

export default function Hero() {
  return (
    <main
      className="relative w-full min-h-screen overflow-hidden"
      style={{ paddingTop: '4rem', backgroundColor: '#FAF7F0' }}
    >
      {/* Interactive cursor grid background */}
      <CursorGrid
        className="absolute inset-0 w-full h-full"
        cellSize={32}
        color="#2F6BFF"
        radius={120}
        gridOpacity={0.07}
        maxOpacity={0.7}
        fillOpacity={0.06}
        lineWidth={1}
        cellRadius={0}
        holdTime={500}
        fadeDuration={900}
        clickPulse={true}
        pulseSpeed={500}
        falloff="smooth"
      />
      {/* Center name + tagline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 w-full max-w-xl px-4 widget-fade-in stagger-1">
        <h1
          className="font-bold text-[72px] leading-none mb-4 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Yiyi
        </h1>
        <p className="text-muted text-lg mb-8 font-medium">Builder · Thinker · Creator</p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/works"
            className="bg-blue text-white text-sm font-medium px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            View Works
          </Link>
          <Link
            to="/contact"
            className="border border-text text-sm font-medium px-6 py-3 rounded-full hover:bg-text hover:text-bg transition-colors"
          >
            Say Hi
          </Link>
        </div>
      </div>

      {/* Widget: Currently Exploring (upper-left) */}
      <div className="absolute top-[15%] left-[10%] w-64 bg-sticky-yellow p-5 border border-border soft-shadow widget-fade-in stagger-2 -rotate-2 hover:rotate-0 transition-transform cursor-pointer">
        <div className="flex justify-between mb-2">
          <span className="material-symbols-outlined text-[16px] opacity-70">push_pin</span>
        </div>
        <p className="text-sm font-medium leading-relaxed">
          Currently Exploring:<br />
          Generative UI · Design Systems
        </p>
      </div>

      {/* Widget: Music player (bottom-left) */}
      <div className="absolute bottom-[20%] left-[12%] w-56 bg-surface p-4 border border-border soft-shadow widget-fade-in stagger-3 rotate-[1.5deg] hover:rotate-0 transition-transform">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-bg-dim border border-border flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px] text-muted">music_note</span>
          </div>
          <div>
            <p className="text-xs font-bold">lo-fi study beats</p>
            <p className="text-[10px] text-muted">ChilledCow</p>
          </div>
        </div>
        <div className="w-full bg-border h-1 mb-3 overflow-hidden">
          <div className="bg-blue h-full w-1/3" />
        </div>
        <div className="flex justify-center gap-4">
          <span className="material-symbols-outlined text-[18px] text-muted cursor-pointer hover:text-text">skip_previous</span>
          <span className="material-symbols-outlined text-[18px] cursor-pointer hover:text-blue">play_arrow</span>
          <span className="material-symbols-outlined text-[18px] text-muted cursor-pointer hover:text-text">skip_next</span>
        </div>
      </div>

      {/* Widget: Folder (upper-right) */}
      <div className="absolute top-[22%] right-[10%] w-60 widget-fade-in stagger-4 -rotate-1 hover:rotate-0 transition-transform cursor-pointer">
        <div
          className="inline-block px-3 py-1.5 border border-b-0 border-border text-xs font-bold relative top-[1px]"
          style={{ backgroundColor: '#A7D8FF', borderRadius: '4px 4px 0 0' }}
        >
          Projects / 2026
        </div>
        <div className="bg-sticky-blue p-4 border border-border soft-shadow" style={{ borderRadius: '0 4px 4px 4px' }}>
          <div className="flex flex-col gap-2">
            <div className="bg-white/50 p-2 flex items-center gap-2 text-xs rounded">
              <span className="material-symbols-outlined text-[14px]">draft</span> personal_web.tsx
            </div>
            <div className="bg-white/50 p-2 flex items-center gap-2 text-xs rounded">
              <span className="material-symbols-outlined text-[14px]">draft</span> design_system.md
            </div>
          </div>
        </div>
      </div>

      {/* Widget: Notification (top-center-right) */}
      <div className="absolute top-24 right-1/4 bg-surface p-3 border border-border soft-shadow flex items-center gap-3 widget-fade-in stagger-5 z-20" style={{ borderRadius: 12 }}>
        <div className="w-2 h-2 rounded-full bg-green-500 ml-1 shrink-0" />
        <div>
          <p className="text-xs font-bold">New project dropped</p>
        </div>
        <Link to="/works" className="text-xs text-blue font-medium ml-2 hover:underline shrink-0">
          View →
        </Link>
      </div>

      {/* Widget: Sticky note (bottom-right) */}
      <div className="absolute bottom-[25%] right-[12%] w-48 bg-sticky-pink p-4 border border-border soft-shadow widget-fade-in stagger-6 rotate-2 hover:rotate-0 transition-transform cursor-pointer">
        <div className="flex justify-between mb-2">
          <span className="material-symbols-outlined text-[14px] opacity-50">push_pin</span>
        </div>
        <p className="text-sm font-medium">Note to self:</p>
        <p className="text-sm italic mt-1">Keep it simple, make it significant.</p>
      </div>

      {/* Widget: Project preview (bottom-center) */}
      <div className="absolute bottom-[10%] left-[40%] w-48 bg-surface p-3 border border-border soft-shadow widget-fade-in stagger-7 -rotate-3 hover:rotate-0 transition-transform z-0">
        <div className="w-full h-24 bg-sticky-blue border border-border mb-3" />
        <p className="text-xs font-bold mb-1">Design System V2</p>
        <div className="flex gap-1">
          <span className="text-[9px] bg-bg-dim px-1.5 py-0.5 border border-border text-muted">Figma</span>
          <span className="text-[9px] bg-bg-dim px-1.5 py-0.5 border border-border text-muted">React</span>
        </div>
      </div>

      {/* Bottom teaser */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-xl px-8 z-20 text-center pointer-events-none">
        <p className="text-sm font-medium text-muted mb-3" style={{ fontFamily: 'var(--font-mono)' }}>
          Selected Works →
        </p>
        <div className="flex justify-center gap-4 pointer-events-auto">
          {['#A7D8FF', '#F8D66D', '#FFB3C1'].map((color, i) => (
            <Link
              key={i}
              to="/works"
              className="w-24 h-16 border border-border soft-shadow hover:-translate-y-1 transition-transform"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
