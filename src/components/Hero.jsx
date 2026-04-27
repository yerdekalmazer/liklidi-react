import Button from './Button.jsx'
import { W } from './Words.jsx'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="r-up">
          <span className="eyebrow">Konya · Collective House · Est. 2024</span>
        </div>

        <h1 className="hero-title r-up">
          <span className="words wf">
            <W>Markanızı</W> <W>sadece</W> <W>büyütmüyoruz,</W>
          </span>
          <br />
          <span className="words wf">
            <W accent>konumlandırıyoruz.</W>
          </span>
        </h1>

        <div className="hero-foot r-up">
          <p className="hero-lead">
            Yaratıcılık, strateji ve görünürlüğü tek yapıda birleştiriyoruz.
            Türkiye'nin yeni nesil Celebrity PR, İletişim, Reklam ve Yazılım Ajansı.
          </p>
          <div className="hero-cta-group">
            <Button href="#hizmetler" variant="primary">Projelerimizi Keşfet</Button>
            <Button href="#iletisim" variant="ghost">Bizimle Çalış</Button>
          </div>
        </div>

        <div className="scroll-ind">Aşağı kaydır</div>
      </div>
    </section>
  )
}
