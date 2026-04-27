import { W } from './Words.jsx'

const cells = [
  { num: '01', title: 'Geniş Talent Ağı', desc: 'Proje bazlı dinamik yetenek havuzu ile hızlı çözüm.' },
  { num: '02', title: 'Influencer Network', desc: 'Güçlü celebrity ve influencer ilişkileri.' },
  { num: '03', title: '360° Hizmet', desc: 'Reklam, içerik ve yazılım tek çatı altında.' },
  { num: '04', title: 'Stratejik Destek', desc: 'Marka imajı ve dijital görünürlükte profesyonel danışmanlık.' },
  { num: '05', title: 'Esnek Operasyon', desc: 'Hızlı, esnek ve güvenilir prodüksiyon yapısı.' },
  { num: '06', title: 'Genç Ekip', desc: 'Yaratıcı ve multidisipliner kolektif kadro.' },
  { num: '07', title: 'Trend Belirleyen', desc: 'Trendleri takip etmiyor, biz belirliyoruz.' },
  { num: '08', title: 'Ölçülebilir Sonuç', desc: 'Sürdürülebilir büyüme ve veri odaklı raporlama.' },
]

export default function Why() {
  return (
    <section id="neden" className="why">
      <div className="container">
        <div className="why-head r-up">
          <div>
            <span className="label">Neden Liklidi · 03</span>
            <h2 className="h-section">
              <span className="words wf">
                <W>Çünkü</W> <W>ajans</W> <W>değil,</W> <W accent>kolektifiz.</W>
              </span>
            </h2>
          </div>
          <p>Reklam, içerik, yazılım ve etkinliği birleştiren çok disiplinli ekip.</p>
        </div>

        <div className="why-grid r-up">
          {cells.map((c, i) => (
            <div className="why-cell" key={i}>
              <div className="num">{c.num}</div>
              <h4>{c.title}</h4>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
