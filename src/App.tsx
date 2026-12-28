import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { ProjectCard } from './components/ProjectCard'
import { Skills } from './components/Skills'
import { projects } from './content'

export function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-20 focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <section id="projects" aria-labelledby="projects-title" className="wrap py-section">
          <h2 id="projects-title" className="text-h2">
            Projects
          </h2>
          <div className="mt-10 grid gap-6 md:mt-14">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
        <section
          id="experience"
          aria-label="Experience and skills"
          className="wrap @container border-t border-line py-section"
        >
          {/* Two columns when this section is wide enough, whatever the screen size. */}
          <div className="grid gap-16 @4xl:grid-cols-2 @4xl:gap-20">
            <Experience />
            <Skills />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  )
}
