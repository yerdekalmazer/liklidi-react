import { W } from './Words.jsx'
import useTilt from '../hooks/useTilt.js'

const services = [
  {
    cls: 'b-1 featured',
    num: '01 — Casting & Talent',
    title: <>Doğru yüz, <span className="accent">doğru proje</span>, doğru etki.</>,
    desc: 'AVM etkinlikleri, fuarlar ve stand görevlilerinden reklam çekimlerine; projelere özel dinamik talent havuzu ve profesyonel ekip koordinasyonu.',
    meta: 'Talent Network',
    big: true,
    visual: true,
  },
  {
    cls: 'b-2',
    num: '02 — PR',
    title: <>Celebrity <span className="accent">PR</span></>,
    desc: null,
    meta: 'Görünürlük',
  },
  {
    cls: 'b-3',
    num: '03 — Brand',
    title: <>Marka <span className="accent">Stratejisi</span></>,
    desc: 'Markalar rastgele büyümez. Doğru konumlandırılır.',
    meta: 'Konumlandırma',
  },
  {
    cls: 'b-4',
    num: '04 — Content',
    title: <>İçerik & <span className="accent">Prodüksiyon</span></>,
    desc: 'Dikkat çekmek yetmez. İz bırakmak gerekir.',
    meta: 'Reels · TikTok · Reklam',
  },
  {
    cls: 'b-5',
    num: '05 — Tech',
    title: <>Yazılım & <span className="accent">Dijital</span> Çözümler</>,
    desc: 'Görünüm kadar altyapı da önemlidir. Web, e-ticaret, UI/UX ve özel yazılım.',
    meta: 'Web · E-Ticaret · UI/UX · Veri',
  },
  {
    cls: 'b-6',
    num: '06 — Event',
    title: <>Etkinlik & <span className="accent">Organizasyon</span></>,
    desc: 'Markanı anlatma, yaşat. Lansman, VIP davet ve influencer buluşmaları.',
    meta: 'Lansman · VIP · Buluşma',
  },
]

function Card({ item }) {
  const ref = useTilt()
  return (
    <a href="#" className={`b-card ${item.cls}`} ref={ref} data-cursor="text" data-cursor-text="Keşfet">
      <div>
        <span className="b-num">{item.num}</span>
        <h3 style={item.big ? { fontSize: 'inherit' } : undefined}>{item.title}</h3>
        {item.desc && <p style={item.big ? { maxWidth: 480, fontSize: 16 } : undefined}>{item.desc}</p>}
      </div>
      <div className="b-meta">
        <span>{item.meta}</span>
        <span className="b-arrow">↗</span>
      </div>
      {item.visual && <div className="b-visual"></div>}
    </a>
  )
}

export default function Services() {
  return (
    <section id="hizmetler">
      <div className="container">
        <div className="bento-head r-up">
          <div>
            <span className="label">Hizmetler · 02</span>
            <h2 className="h-section">
              <span className="words wf">
                <W>Etkisi</W> <W>olan</W> <W accent>işler</W> <W>üretiyoruz.</W>
              </span>
            </h2>
          </div>
          <div style={{ maxWidth: 320, color: 'var(--muted)', fontSize: 15 }}>
            Marka stratejisinden yazılıma — tek çatı altında 360° hizmet.
          </div>
        </div>

        <div className="bento r-up">
          {services.map((s, i) => <Card key={i} item={s} />)}
        </div>
      </div>
    </section>
  )
}
