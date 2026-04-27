export default function Nav() {
  return (
    <nav className="nav" data-cursor="big">
      <a href="#" className="brand">
        <span className="brand-mark"></span>
        <span>LIKLIDI</span>
      </a>
      <div className="nav-menu">
        <a href="#hakkimizda">Hakkımızda</a>
        <a href="#hizmetler">Hizmetler</a>
        <a href="#neden">Neden</a>
        <a href="#vizyon">Vizyon</a>
      </div>
      <a href="#iletisim" className="nav-cta" data-cursor="big">
        <span className="nav-cta-dot"></span>
        <span>İletişime Geç</span>
      </a>
    </nav>
  )
}
