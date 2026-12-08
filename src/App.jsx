import { useState } from 'react'
import { ThemeProvider } from './hooks/useTheme'
import Loading from './components/Loading'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Hackathons from './components/Hackathons'
import Certifications from './components/Certifications'
import Leadership from './components/Leadership'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false)

  return (
    <ThemeProvider>
      {!loadingDone && <Loading onDone={() => setLoadingDone(true)} />}
      {loadingDone && (
        <>
          <Navbar />
          <main>
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Experience />
            <Education />
            <Hackathons />
            <Certifications />
            <Leadership />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </ThemeProvider>
  )
}
