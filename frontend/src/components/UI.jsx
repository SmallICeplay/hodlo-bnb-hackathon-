import { clsx } from 'clsx'
import { useState, useEffect, useRef } from 'react'

function useRoll(value) {
  const prev = useRef(value)
  const [key, setKey] = useState(0)
  useEffect(() => {
    if (prev.current === value) return
    prev.current = value
    setKey(k => k + 1)
  }, [value])
  return key
}

export function Card({ children, className, style }) {
  return (
    <div className={clsx('w3-card p-4', className)} style={style}>
      {children}
    </div>
  )
}

// BNB 风格 Loading
export function CyberLoader({ label = 'LOADING', meta, className, style }) {
  return (
    <div className={clsx('cyber-loader', className)} style={style}>
      <div className="cyber-loader-frame">
        <div className="cyber-loader-bar" />
        <div className="cyber-loader-row">
          <span className="cyber-loader-bracket">[</span>
          <span className="cyber-loader-label">
            {label}
            <span className="cyber-loader-dot" />
          </span>
          <span className="cyber-loader-bracket">]</span>
        </div>
      </div>
      {meta && (
        <div className="cyber-loader-meta">
          {meta}<span className="cyber-loader-meta-blink" />
        </div>
      )}
    </div>
  )
}

export function Badge({ children, color = 'blue' }) {
  const colors = {
    blue:   'bg-accent-gold/10 text-accent-gold border-accent-gold/30',
    green:  'bg-accent-green/10 text-accent-green border-accent-green/30',
    red:    'bg-accent-red/10 text-accent-red border-accent-red/30',
    yellow: 'bg-accent-yellow/10 text-accent-yellow border-accent-yellow/30',
    purple: 'bg-accent-purple/10 text-accent-purple border-accent-purple/30',
    gray:   'bg-dark-600 text-gray-400 border-dark-500',
  }
  return (
    <span className={clsx('text-xs px-2 py-0.5 rounded-md border font-medium tracking-wide', colors[color])}>
      {children}
    </span>
  )
}

export function PnlValue({ value, suffix = 'U' }) {
  const isPos = value >= 0
  return (
    <span className={clsx('font-mono', isPos ? 'pnl-positive' : 'pnl-negative')}>
      {isPos ? '+' : ''}{typeof value === 'number' ? value.toFixed(4) : value}{suffix}
    </span>
  )
}

export function Button({ children, onClick, disabled, variant = 'primary', className, size = 'md' }) {
  const variants = {
    primary: 'bg-accent-gold/12 hover:bg-accent-gold/20 text-accent-gold border border-accent-gold/40 hover:border-accent-gold/70',
    danger:  'bg-accent-red/12 hover:bg-accent-red/20 text-accent-red border border-accent-red/40 hover:border-accent-red/70',
    ghost:   'bg-dark-700 hover:bg-dark-600 text-gray-400 border border-dark-500 hover:border-dark-400',
    success: 'bg-accent-green/12 hover:bg-accent-green/20 text-accent-green border border-accent-green/40 hover:border-accent-green/70',
  }
  const sizes = { sm: 'px-3 py-1 text-xs', md: 'px-4 py-1.5 text-sm', lg: 'px-6 py-2.5 text-base' }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'cp-btn font-medium transition-all disabled:opacity-30 disabled:cursor-not-allowed rounded-lg',
        variants[variant], sizes[size], className
      )}
    >
      {children}
    </button>
  )
}

export function Toggle({ checked, onChange, label }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer select-none">
      <div
        onClick={() => onChange(!checked)}
        className={clsx(
          'cp-toggle',
          checked && 'cp-toggle-on'
        )}
      >
        <div className="cp-toggle-knob" />
      </div>
      {label && <span className="text-xs font-medium text-gray-400 tracking-wide">{label}</span>}
    </label>
  )
}

export function StatCard({ label, value, sub, color = 'white', index = 0, winRate }) {
  const colors = {
    white:  'text-white',
    green:  'text-accent-green',
    red:    'text-accent-red',
    yellow: 'text-accent-yellow',
  }
  const rollKey = useRoll(value)
  return (
    <Card className="stat-enter" style={{ animationDelay: `${index * 80}ms` }}>
      <div className="text-xs text-gray-500 mb-1 font-medium tracking-widest uppercase">{label}</div>
      <div key={rollKey} className={clsx('text-2xl font-bold font-mono count-roll', colors[color])}>{value}</div>
      {winRate != null ? (
        <div className="mt-2">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>WIN RATE</span><span className="text-gray-400">{winRate}%</span>
          </div>
          <div className="h-1 bg-dark-600 rounded-full overflow-hidden">
            <div
              key={rollKey}
              className="h-full rounded-full bar-fill"
              style={{
                width: `${Math.min(winRate, 100)}%`,
                backgroundColor: winRate >= 50 ? '#F0B90B' : winRate >= 30 ? '#F8D12F' : '#F6465D',
                animationDelay: `${index * 80 + 200}ms`,
              }}
            />
          </div>
        </div>
      ) : sub ? (
        <div className="text-xs text-gray-500 mt-1">{sub}</div>
      ) : null}
    </Card>
  )
}
