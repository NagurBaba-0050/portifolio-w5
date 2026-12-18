import { BootScreen } from '@/components/boot-screen'
import { CircuitTrace } from '@/components/circuit-trace'
import { CustomCursor } from '@/components/custom-cursor'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Education } from '@/components/sections/education'
import { Experience } from '@/components/sections/experience'
import { GithubRepos } from '@/components/sections/github-repos'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <BootScreen />
      <CustomCursor />
      <div aria-hidden="true" className="bg-blueprint pointer-events-none fixed inset-0 -z-10" />
      <div aria-hidden="true" className="bg-pcb pointer-events-none fixed inset-0 -z-10" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <CircuitTrace />
        <Skills />
        <CircuitTrace flip />
        <Projects />
        <GithubRepos />
        <CircuitTrace />
        <Experience />
        <CircuitTrace flip />
        <Education />
        <CircuitTrace />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
