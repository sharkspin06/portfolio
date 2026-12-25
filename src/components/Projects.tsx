import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { projects, type Project } from '../data/content'
import { ArrowLink, Reveal } from './ui'

export const ProjectCard = ({
  project,
  index,
  onOpen,
  tabIndex,
}: {
  project: Project
  index: number
  onOpen: () => void
  tabIndex?: number
}) => (
  <button type="button" onClick={onOpen} tabIndex={tabIndex} className="group block w-full text-left">
    <div className="relative overflow-hidden rounded-[var(--radius)] bg-[var(--card)] aspect-[4/3]">
      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.035]"
      />
      <span className="absolute left-3 top-3 rounded-full bg-[#e5e5e5] px-3 py-1 text-[var(--on-accent)] text-[0.75rem] font-medium opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
        View project +
      </span>
    </div>
    <div className="mt-2.5 grid grid-cols-[1.75rem_1fr] gap-x-1 text-[0.875rem] leading-[1.3]">
      <span className="text-[var(--mute)] tabular-nums">{String(index + 1).padStart(2, '0')}</span>
      <div className="flex flex-col">
        <span className="font-medium">{project.title}</span>
        <span className="text-[var(--mute)]">{project.subtitle}</span>
      </div>
    </div>
  </button>
)

export const ProjectModal = ({ project, onClose }: { project: Project | null; onClose: () => void }) => {
  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null
  return createPortal(
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] animate-fade-in" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-3xl overflow-y-auto bg-[var(--paper)] p-[var(--margin)] sm:p-6 animate-slide-in-right">
        <div className="flex items-start justify-between gap-6">
          <div>
            <h3 className="text-[2rem] sm:text-[2.5rem] font-semibold leading-none tracking-[-0.04em]">{project.title}</h3>
            <p className="mt-2 text-[var(--mute)]">{project.subtitle}</p>
          </div>
          <button type="button" onClick={onClose} className="muted-hover shrink-0 text-[0.875rem]" autoFocus>
            Close ✕
          </button>
        </div>
        <p className="mt-8 max-w-xl text-[1.0625rem] leading-[1.45]">{project.description}</p>
        {project.link && (
          <p className="mt-6">
            <ArrowLink href={project.link}>{project.link.startsWith('https://github.com/') ? 'View code' : 'Visit site'}</ArrowLink>
          </p>
        )}
        <div className="mt-8 overflow-hidden rounded-[var(--radius)] bg-[var(--card)]">
          <img src={project.image} alt={project.title} className="w-full h-auto" />
        </div>
        {project.gallery?.map((shot) => (
          <div key={shot.src} className="mt-4 overflow-hidden rounded-[var(--radius)] bg-[var(--card)]">
            <img src={shot.src} alt={shot.alt} loading="lazy" className="w-full h-auto" />
          </div>
        ))}
      </div>
    </div>
    ,
    document.body,
  )
}

const Projects = () => {
  const [open, setOpen] = useState<Project | null>(null)
  const shown = projects.filter((project) => project.featured)

  return (
    <section id="work" className="relative container-x py-20 sm:py-28 border-t border-[var(--line)]">
      <div className="grid-12 mb-10">
        <p className="label col-span-6 md:col-span-3">Selected work</p>
        <p className="label col-span-6 md:col-span-3">{String(shown.length).padStart(2, '0')} projects</p>
      </div>

      {/* Marquee: the track holds four identical sets and slides left by two of them (50%), so it loops seamlessly.
          Two sets are needed per half because one set of cards is narrower than a wide screen. */}
      <Reveal className="marquee -mx-[var(--margin)]">
        <div className="marquee_track">
          {[0, 1, 2, 3].map((set) => (
            <div key={set} className="marquee_set" aria-hidden={set > 0 ? true : undefined}>
              {shown.map((project, i) => (
                <div key={`${set}-${i}`} className="marquee_item">
                  <ProjectCard
                    project={project}
                    index={i}
                    onOpen={() => setOpen(project)}
                    tabIndex={set > 0 ? -1 : undefined}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mt-14">
        <Link to="/projects" className="link-arrow text-[1.25rem] font-medium">
          <span>All projects</span>
          <sup aria-hidden="true">↗</sup>
        </Link>
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  )
}

export default Projects
