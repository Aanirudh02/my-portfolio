import { useState } from 'react'
import Loading from './components/Loading'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Hackathons from './components/Hackathons'
import Certifications from './components/Certifications'
import Leadership from './components/LeaderShip'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/CursorGlow'
import './App.css'

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false)

  return (
    <>
      <CursorGlow />

      {!loadingDone && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9000 }}>
          <Loading onDone={() => setLoadingDone(true)} />
        </div>
      )}

      {loadingDone && (
        <div>
          <Navbar />
          <main>
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Experience />
            <Hackathons />
            <Certifications />
            <Leadership />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </>
  )
}