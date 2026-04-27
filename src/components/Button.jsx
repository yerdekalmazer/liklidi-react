import useMagnetic from '../hooks/useMagnetic.js'

export default function Button({ href = '#', variant = 'primary', children, target, rel }) {
  const ref = useMagnetic()
  return (
    <a href={href} className={`btn-mag ${variant}`} ref={ref} target={target} rel={rel}>
      <span>{children}</span>
      <span className="arrow-wrap">↗</span>
    </a>
  )
}
