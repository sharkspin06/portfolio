import { certifications, experience, leadership, socials } from '../data/content'
import { ArrowLink, ListBlock, Reveal } from './ui'

const skills = {
  Frontend: ['React', 'TypeScript / JavaScript', 'HTML & CSS, Tailwind', 'RESTful APIs', 'Real-time data (Firebase)', 'Responsive UI: desktop, tablet, phone'],
  'Backend & infrastructure': ['Python', 'PHP', 'SQL databases', 'Linux servers & virtual machines', 'AWS & cloud services', 'Edge devices (Raspberry Pi)'],
  Tools: ['Git & GitHub', 'Vercel & web hosting', 'System monitoring & backups', 'Machine learning (MediaPipe)'],
}

const About = () => {
  return (
    <section id="info" className="relative container-x py-20 sm:py-28 border-t border-[var(--line)]">
      <div className="grid-12 gap-y-14">
        <Reveal className="col-span-12 lg:col-span-6">
          <p className="label mb-3">Info</p>
          <p className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium tracking-[-0.025em] max-w-[34ch]">
            Software developer who builds and maintains reliable web applications, from React frontends to
            Python and PHP backends, real-time data, and the servers they run on. Currently keeping a
            national early-warning system online at DOST-PHIVOLCS.
          </p>
        </Reveal>

        {/* Experience */}
        <Reveal className="col-span-12 lg:col-start-7 lg:col-span-6">
          <p className="label mb-3">Experience</p>
          <div className="flex flex-col">
            {experience.map((job) => (
              <details key={job.role} className="group border-t border-[var(--line)] py-3 last:border-b">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <span className="font-medium">{job.role}</span>
                  <span className="flex items-baseline gap-3 text-[var(--mute)]">
                    {job.org}
                    <span className="inline-block w-3 text-center transition-transform duration-300 group-open:rotate-45">+</span>
                  </span>
                </summary>
                <ul className="mt-3 flex flex-col gap-1 pl-0 text-[0.875rem] text-[var(--ink-2)]">
                  {job.points.map((pt) => (
                    <li key={pt} className="before:mr-2 before:text-[var(--mute)] before:content-['–']">{pt}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal className="col-span-6 md:col-span-3">
          <div className="flex flex-col gap-10">
            {Object.entries(skills).map(([group, items]) => (
              <ListBlock key={group} heading={group}>
                {items.map((s) => <li key={s}>{s}</li>)}
              </ListBlock>
            ))}
          </div>
        </Reveal>

        <Reveal className="col-span-6 md:col-span-3" delay={60}>
          <ListBlock heading="Education">
            <li>Central Luzon State University</li>
            <li className="text-[var(--mute)]">BS Information Technology, Systems Development</li>
            <li className="text-[var(--mute)]">GPA 1.78 · Graduated 2025</li>
          </ListBlock>
        </Reveal>

        <Reveal className="col-span-6 md:col-span-3" delay={120}>
          <ListBlock heading="Certifications">
            {certifications.map((c) => (
              <li key={c.name}>
                {c.name}
                <span className="block text-[0.8125rem] text-[var(--mute)]">{c.meta}</span>
              </li>
            ))}
          </ListBlock>
        </Reveal>

        <Reveal className="col-span-6 md:col-span-3" delay={180}>
          <div className="flex flex-col gap-10">
            <ListBlock heading="Leadership & activities">
              {leadership.map((c) => (
                <li key={c.name}>
                  {c.name}
                  <span className="block text-[0.8125rem] text-[var(--mute)]">{c.meta}</span>
                </li>
              ))}
            </ListBlock>
            <ListBlock heading="Follow">
              {socials.map((s) => (
                <li key={s.label}><ArrowLink href={s.href}>{s.label}</ArrowLink></li>
              ))}
            </ListBlock>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default About
