import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

/** Light / black-dark switch. The saved choice is applied before first paint by a script in index.html. */
const ThemeToggle = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="muted-hover flex items-center gap-1.5 text-[0.875rem]"
    >
      <span
        aria-hidden="true"
        className="relative inline-block h-[0.7rem] w-[0.7rem] overflow-hidden rounded-full border border-current"
      >
        <span
          className="absolute inset-y-0 left-0 bg-current transition-all duration-300"
          style={{ width: dark ? '100%' : '50%' }}
        />
      </span>
      {dark ? 'Light' : 'Dark'}
    </button>
  )
}

interface HeaderProps {
  /** When true the wordmark starts big and collapses to "PJ" on scroll. */
  collapsible?: boolean
}

const SCROLL_RANGE = 0.45 // fraction of viewport height to finish the collapse

const Header = ({ collapsible = true }: HeaderProps) => {
  const headerRef = useRef<HTMLElement>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const spacerRef = useRef<HTMLDivElement>(null)

  // Fit "PJ VALENCIA" to the available width, then size the spacer under the fixed header.
  useLayoutEffect(() => {
    const root = document.documentElement
    const fit = () => {
      const header = headerRef.current
      const probe = measureRef.current
      if (!header || !probe) return
      const styles = getComputedStyle(header)
      const available =
        header.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight)
      const at100 = probe.getBoundingClientRect().width // probe is rendered at 100px
      const big = Math.max(40, (available / at100) * 100 * 0.97)
      root.style.setProperty('--big', `${big}px`)

      if (spacerRef.current) {
        // height of the header in its expanded state
        const prevP = root.style.getPropertyValue('--p')
        root.style.setProperty('--p', '0')
        spacerRef.current.style.height = `${header.offsetHeight}px`
        root.style.setProperty('--p', prevP || '0')
      }
    }
    fit()
    document.fonts?.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (!collapsible) {
      root.style.setProperty('--p', '1')
      return
    }
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * SCROLL_RANGE)))
        root.style.setProperty('--p', p.toFixed(4))
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
    }
  }, [collapsible])

  const navLink = 'muted-hover text-[0.875rem]'

  return (
    <>
      <header ref={headerRef} className="site-header container-x">
        <nav className="absolute right-[var(--margin)] top-[1.05rem] flex gap-3 sm:gap-5" aria-label="Primary">
          {collapsible ? (
            <>
              <a href="#work" className={navLink}>Work</a>
              <Link to="/projects" className={navLink}>Projects</Link>
              <a href="#info" className={navLink}>Info</a>
            </>
          ) : (
            <Link to="/" className={navLink}>← Home</Link>
          )}
          <a href="/resume.pdf" download="PJ_Valencia_Resume.pdf" className={navLink}>
            Resume
          </a>
          <ThemeToggle />
        </nav>

        <Link to="/" className="wordmark" aria-label="PJ Valencia, home">
          <span>PJ</span>
          <span className="valencia" aria-hidden="true">VALENCIA</span>
        </Link>

        {/* invisible probe used to measure the wordmark at 100px */}
        <span
          ref={measureRef}
          aria-hidden="true"
          className="wordmark"
          style={{
            position: 'absolute',
            visibility: 'hidden',
            fontSize: '100px',
            margin: 0,
            padding: 0,
            left: 0,
            top: 0,
          }}
        >
          <span>PJ</span>
          <span className="valencia" style={{ opacity: 0 }}>VALENCIA</span>
        </span>
      </header>
      {collapsible && <div ref={spacerRef} aria-hidden="true" />}
      {!collapsible && <div className="h-[4.5rem]" aria-hidden="true" />}
    </>
  )
}

export default Header
