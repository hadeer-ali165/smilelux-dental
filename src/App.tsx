import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <div className="dark-band">
          <Services />
          <About />
        </div>
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
