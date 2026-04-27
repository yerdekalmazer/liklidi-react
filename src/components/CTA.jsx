import Button from './Button.jsx'
import { W } from './Words.jsx'

export default function CTA() {
  return (
    <section id="iletisim" className="cta">
      <div className="container">
        <div className="r-up">
          <div className="cta-eyebrow">Kapanış · Hazır mısın?</div>
          <h2>
            <span className="words wf"><W>Birlikte</W></span>
            <span className="accent">
              <span className="words wf"><W>büyüyelim.</W></span>
            </span>
          </h2>
          <div className="cta-actions">
            <Button href="mailto:hello@liklidi.com" variant="primary">İletişime Geç</Button>
            <Button href="https://instagram.com/liklidi" target="_blank" rel="noopener" variant="ghost">Instagram</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
