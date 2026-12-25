import { EMAIL } from '../data/content'

const Contact = () => {
  return (
    <footer id="contact" className="relative container-x border-t border-[var(--line)] pt-16 pb-6">
      <a
        href={`mailto:${EMAIL}`}
        className="group block text-[clamp(2.5rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.055em]"
      >
        Let&rsquo;s work
        <br />
        together
        <sup className="top-[0.1em] ml-[0.12em] inline-block text-[0.45em] leading-none align-top transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          ↗
        </sup>
      </a>
      <div className="mt-16 grid-12 text-[0.8125rem] text-[var(--mute)]">
        <p className="col-span-6 md:col-span-3">Princess Jullie Valencia</p>
        <p className="col-span-6 md:col-span-3">Updated 12.16.26</p>
        <p className="hidden md:block md:col-start-12 md:col-span-1 text-right">©2026</p>
      </div>
    </footer>
  )
}

export default Contact
