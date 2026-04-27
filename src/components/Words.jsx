export default function Words({ children, className = '' }) {
  // children: array of { text, accent } or strings
  return <span className={`words wf ${className}`}>{children}</span>
}

export function W({ children, accent = false }) {
  return <span className={`w ${accent ? 'accent' : ''}`}>{children}</span>
}
