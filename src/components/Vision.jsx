import { W } from './Words.jsx'

export default function Vision() {
  return (
    <section id="vizyon" className="vm">
      <div className="container">
        <div className="r-up">
          <span className="label">Vizyon & Misyon · 04</span>
          <h2 className="h-section">
            <span className="words wf">
              <W>Yerel</W> <W>gücü,</W> <W accent>global</W> <W>bakışla.</W>
            </span>
          </h2>
        </div>

        <div className="vm-grid">
          <div className="vm-card r-up">
            <span className="vm-num">01</span>
            <span className="vm-label">Vizyon</span>
            <h3>Trendleri belirleyen ajans olmak.</h3>
            <p>İletişim, reklam ve dijital dünyanın kesişiminde konumlanan, markalara yalnızca görünürlük değil <strong>kalıcı değer ve güçlü bir kimlik</strong> kazandıran öncü bir yapı olmak.</p>
            <p>Markaların, yeteneklerin ve projelerin potansiyelini ortaya çıkarıp; doğru kitlelerle, doğru platformlarda, doğru hikâyelerle buluşturmak.</p>
          </div>
          <div className="vm-card r-up">
            <span className="vm-num">02</span>
            <span className="vm-label">Misyon</span>
            <h3>Uçtan uca yaratıcı çözümler.</h3>
            <p>Markalara ve yeteneklere <span className="accent">stratejik ve yaratıcı çözümler</span> sunarak büyüme süreçlerine değer katmak.</p>
            <p>Influencer yönetiminden yazılıma kadar tüm hizmetlerde; ölçülebilir sonuçlar, sürdürülebilir büyüme ve güçlü marka algısı oluşturmak.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
