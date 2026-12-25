import { useState } from 'react'
import { EMAIL, socials } from '../data/content'
import { ArrowLink, Reveal } from './ui'

const CopyEmail = () => {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="group relative inline-flex h-[1.35em] overflow-hidden text-left"
      aria-live="polite"
    >
      <span
        className="block transition-transform duration-300 ease-out"
        style={{ transform: copied ? 'translateY(-100%)' : 'none' }}
      >
        <span className="block group-hover:underline underline-offset-2">{EMAIL}</span>
        <span className="block">Copied to clipboard ✓</span>
      </span>
    </button>
  )
}

const Hero = () => {
  return (
    <section id="home" className="relative container-x pt-6 pb-20 sm:pb-28">
      <div className="grid-12 gap-y-10">
        {/* Bio */}
        <Reveal className="col-span-12 md:col-span-7 lg:col-span-5">
          <p className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium tracking-[-0.025em]">
            PJ Valencia is a Full-Stack Developer from the Philippines with four years of experience building web
            applications, mobile apps, business systems, and AI-powered solutions. Passionate about automation,
            emerging technologies, and solving real-world problems through software.
          </p>
        </Reveal>

        {/* Currently */}
        <Reveal className="col-span-6 md:col-span-3 lg:col-start-8 lg:col-span-2" delay={80}>
          <p className="label mb-3">Currently</p>
          <ul className="flex flex-col gap-1.5">
            <li>Project Technical Specialist II, DOST-PHIVOLCS</li>
            <li>Freelance programmer</li>
            <li>Learning ML &amp; AI engineering</li>
            <li>
              <ArrowLink href="https://cinephileph.website">Building Cinephile</ArrowLink>
            </li>
          </ul>
        </Reveal>

        {/* Contact */}
        <Reveal className="col-span-6 md:col-span-2 lg:col-span-3" delay={160}>
          <p className="label mb-3">Get in touch</p>
          <ul className="flex flex-col gap-1.5">
            <li><CopyEmail /></li>
            {socials.map((s) => (
              <li key={s.label}>
                <ArrowLink href={s.href}>{s.label}</ArrowLink>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Big image */}
        <Reveal className="col-span-12 mt-4" delay={120}>
          <div className="relative overflow-hidden rounded-[var(--radius)] bg-[var(--line)] aspect-[4/5] sm:aspect-[16/9]">
            <img src="/me.jpg" alt="PJ Valencia" className="absolute inset-0 h-full w-full object-cover" />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[0.875rem]">
            <p className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[var(--lime)] ring-1 ring-[var(--line)]" />
              Open to opportunities &amp; freelance work
            </p>
            <a href="/resume.pdf" download="PJ_Valencia_Resume.pdf" className="link-arrow">
              <span>Download resume</span>
              <sup aria-hidden="true">↓</sup>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Hero
