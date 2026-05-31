import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Process } from './components/Process'
import { FinalCta } from './components/FinalCta'
import { Services } from './components/Services'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { WhyChooseUs } from './components/WhyChooseUs'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-site text-white">
      <div className="site-noise" />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Process />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
