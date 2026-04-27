const items = [
  { text: 'Casting', stroke: false },
  { text: 'Celebrity PR', stroke: true },
  { text: 'Marka Stratejisi', stroke: false },
  { text: 'İçerik', stroke: true },
  { text: 'Yazılım', stroke: false },
  { text: 'Etkinlik', stroke: true },
  { text: 'Influencer', stroke: false },
]

function Track() {
  return (
    <span>
      {items.map((it, i) => (
        <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 70 }}>
          <span className={it.stroke ? 'stroke' : ''}>{it.text}</span>
          <span className="dot"></span>
        </span>
      ))}
    </span>
  )
}

export default function Marquee() {
  return (
    <div className="marquee-section">
      <div className="marquee">
        <Track />
        <Track />
      </div>
    </div>
  )
}
