import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Why from './components/Why.jsx'
import Manifesto from './components/Manifesto.jsx'
import Vision from './components/Vision.jsx'
import CTA from './components/CTA.jsx'
import Footer from './components/Footer.jsx'
import useWordReveal from './hooks/useWordReveal.js'
import useReveal from './hooks/useReveal.js'

export default function App() {
  useWordReveal()
  useReveal()
  return (
    <>
      <Cursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Why />
      <Manifesto />
      <Vision />
      <CTA />
      <Footer />
    </>
  )
}
