import { W } from './Words.jsx'

export default function About() {
  return (
    <section id="hakkimizda" className="about">
      <div className="container">
        <div className="about-head r-up">
          <div>
            <span className="label">Hakkımızda · 01</span>
            <h2 className="h-section">Yeteneklerin, markaların ve <span className="accent">fikirlerin</span> buluştuğu çatı.</h2>
          </div>
          <p>Konya merkezli, vizyoner bir bakış açısıyla kurulduk.</p>
        </div>

        <p className="about-text r-up">
          <span className="words wf">
            <W>Liklidi</W> <W>Collective</W> <W>House,</W> <W>genç</W> <W>ve</W> <W>vizyoner</W> <W>bir</W> <W>bakış</W> <W>açısıyla</W> <W>kurulmuş;</W> <W accent>Celebrity PR,</W> <W accent>İletişim,</W> <W accent>Reklam</W> <W>ve</W> <W accent>Yazılım</W> <W>alanlarında</W> <W>bütünsel</W> <W>çözümler</W> <W>üretiyor.</W>
          </span>
        </p>
      </div>
    </section>
  )
}
