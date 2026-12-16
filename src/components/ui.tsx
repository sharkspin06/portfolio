import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Faint 12-column guide lines fixed behind the page. */
export const GuideLines = () => (
  <div className="guides container-x grid-12" aria-hidden="true">
    {Array.from({ length: 12 }).map((_, i) => (
      <div key={i} className={i >= 4 ? 'hidden md:block' : ''} />
    ))}
  </div>
)

/** Fades + lifts its children in when they enter the viewport. */
export const Reveal = ({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/** Text link with a superscript ↗ arrow and an underline that draws in on hover. */
export const ArrowLink = ({ href, children, external = true }: { href: string; children: ReactNode; external?: boolean }) => (
  <a
    href={href}
    className="link-arrow"
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
  >
    <span>{children}</span>
    <sup aria-hidden="true">↗</sup>
  </a>
)

/** Small grey heading + vertical list, used throughout the Info section. */
export const ListBlock = ({ heading, children }: { heading: string; children: ReactNode }) => (
  <div>
    <p className="label mb-3">{heading}</p>
    <ul className="flex flex-col gap-1.5">{children}</ul>
  </div>
)
