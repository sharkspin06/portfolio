import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Contact from '../components/Contact'
import { ProjectCard, ProjectModal } from '../components/Projects'
import { GuideLines, Reveal } from '../components/ui'
import { projects, type Project } from '../data/content'

const AllProjects = () => {
  const [open, setOpen] = useState<Project | null>(null)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="relative min-h-screen">
      <GuideLines />
      <Header collapsible={false} />
      <main className="relative z-[1] container-x pt-10 pb-24">
        <div className="grid-12 mb-12 gap-y-6">
          <h1 className="col-span-12 md:col-span-6 text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
            All work
          </h1>
          <p className="col-span-12 md:col-start-8 md:col-span-4 self-end text-[1.0625rem] text-[var(--ink-2)]">
            A collection of projects across web development, IoT, games, and machine learning.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-[var(--gutter)] gap-y-10">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 90}>
              <ProjectCard project={project} index={i} onOpen={() => setOpen(project)} />
            </Reveal>
          ))}
        </div>
      </main>
      <Contact />
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </div>
  )
}

export default AllProjects
