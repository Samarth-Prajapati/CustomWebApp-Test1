import { type ReactNode } from 'react'

export type Page = 'dashboard' | 'orders'

interface Props {
  page: Page
  onNavigate: (page: Page) => void
  children: ReactNode
}

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

function ClipboardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <rect x="9" y="3" width="6" height="4" rx="2" />
      <line x1="9" y1="12" x2="15" y2="12" />
      <line x1="9" y1="16" x2="13" y2="16" />
    </svg>
  )
}

const navItems: Array<{ id: Page; label: string; icon: ReactNode }> = [
  { id: 'dashboard', label: 'Dashboard', icon: <GridIcon /> },
  { id: 'orders', label: 'Orders', icon: <ClipboardIcon /> },
]

const PAGE_TITLES: Record<Page, string> = {
  dashboard: 'Dashboard',
  orders: 'Orders',
}

export default function Layout({ page, onNavigate, children }: Props) {
  return (
    <div className="min-h-screen" style={{ background: '#F8FAFC' }}>
      {/* Sidebar */}
      <aside
        className="fixed top-0 left-0 bottom-0 z-30 flex flex-col"
        style={{ width: 240, background: '#1E1B4B' }}
      >
        {/* Brand */}
        <div className="flex items-center gap-2 px-5" style={{ height: 64 }}>
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-sm"
            style={{ background: '#4338CA' }}
          >
            F
          </div>
          <span className="text-white font-semibold text-base tracking-tight">FreshPlate</span>
          <span
            className="ml-auto text-xs font-medium px-1.5 py-0.5 rounded"
            style={{ background: 'rgba(245,158,11,0.15)', color: '#F59E0B' }}
          >
            Admin
          </span>
        </div>

        <div style={{ height: 1, margin: '0 16px', background: 'rgba(255,255,255,0.08)' }} />

        {/* Nav */}
        <nav className="flex-1 px-3 py-4" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {navItems.map(item => {
            const active = item.id === page
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-colors"
                style={
                  active
                    ? { background: '#4338CA', color: '#fff' }
                    : { color: 'rgba(203,213,225,0.9)' }
                }
                onMouseEnter={e => {
                  if (!active) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.08)'
                }}
                onMouseLeave={e => {
                  if (!active) (e.currentTarget as HTMLButtonElement).style.background = ''
                }}
              >
                {item.icon}
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Footer */}
        <div
          className="p-4 text-xs"
          style={{ color: 'rgba(148,163,184,0.7)', borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          FreshPlate Admin v1.0
        </div>
      </aside>

      {/* Top header */}
      <header
        className="fixed top-0 right-0 z-20 flex items-center px-6 bg-white"
        style={{
          left: 240,
          height: 64,
          borderBottom: '1px solid #E2E8F0',
          boxShadow: '0 1px 3px rgba(15,23,42,0.04)',
        }}
      >
        <h1 className="font-semibold" style={{ color: '#0F172A', fontSize: 18 }}>
          {PAGE_TITLES[page]}
        </h1>
      </header>

      {/* Content */}
      <main style={{ marginLeft: 240, marginTop: 64, padding: 24, minHeight: 'calc(100vh - 64px)' }}>
        {children}
      </main>
    </div>
  )
}
