// ── Shared component primitives used across multiple pages ──────────────────

/** Resolve a public/ asset path against Vite's BASE_URL (/oceanview/ on GitHub Pages). */
export function assetUrl(path) {
  if (!path || /^https?:\/\//.test(path) || path.startsWith('data:')) return path
  const normalized = path.replace(/^\/?/, '')
  return `${import.meta.env.BASE_URL}${normalized}`
}

export function Eyebrow({ light, compact, children, style }) {
  const lineColor    = light ? 'rgba(112,186,191,.6)' : '#2494C1'
  const textColor    = light ? '#70BABF' : '#2494C1'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, ...style }}>
      <div style={{ width: 18, height: 1, background: lineColor, flexShrink: 0 }} />
      <span style={{
        fontFamily: 'var(--ov-ff-sans)',
        fontWeight: 600,
        fontSize: compact ? 10 : 11,
        letterSpacing: compact ? '1.4px' : '0.1em',
        textTransform: 'uppercase',
        color: textColor,
      }}>
        {children}
      </span>
    </div>
  )
}
