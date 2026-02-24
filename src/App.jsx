import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import WhatIs from './components/WhatIs'
import Philosophy from './components/Philosophy'
import Protocol from './components/Protocol'
import Preview from './components/Preview'
import Quotes from './components/Quotes'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <main className="relative bg-background min-h-screen selection:bg-accent/40 selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <WhatIs />
      <Philosophy />
      <Protocol />
      <Preview />
      <Quotes />
      <CTA />
      <Footer />
    </main>
  )
}

export default App
