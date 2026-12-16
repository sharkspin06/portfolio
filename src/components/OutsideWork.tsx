import { Reveal } from './ui'

const OutsideWork = () => {
  return (
    <section id="outside-work" className="relative container-x py-20 sm:py-28 border-t border-[var(--line)]">
      <div className="grid-12 gap-y-10">
        <Reveal className="col-span-12 md:col-span-5">
          <p className="label mb-3">Outside of work</p>
          <p className="text-[1.125rem] leading-[1.35] max-w-[42ch]">
            Mostly curating playlists and discovering songs, logging films on Letterboxd, sometimes building
            LEGO, collecting Pokémon TCG, playing Stardew Valley, and spending time with my cats.
          </p>
        </Reveal>
        <Reveal className="col-span-6 md:col-start-7 md:col-span-3" delay={80}>
          <div className="overflow-hidden rounded-[var(--radius)] bg-[var(--card)]">
            <img src="/hobby.png" alt="Hobbies and interests" loading="lazy" className="w-full h-auto" />
          </div>
        </Reveal>
        <Reveal className="col-span-6 md:col-span-3" delay={160}>
          <div className="overflow-hidden rounded-[var(--radius)] bg-[var(--card)]">
            <img src="/cats.png" alt="My pet cats" loading="lazy" className="w-full h-auto" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default OutsideWork
