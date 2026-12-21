import { ArrowDown } from 'lucide-react'

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-bayou-deep"
    >
      <img
        src="/images/project-bayou-hero.jpg"
        alt="Skyline rising above the tree-lined bayou"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/25 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[32vh] bg-gradient-to-b from-transparent to-white" />

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-44 pt-20 md:px-10 md:pb-56">
        <div className="relative isolate w-fit max-w-full p-6 md:p-10">
          <div
            aria-hidden="true"
            className="absolute -inset-x-6 -inset-y-6 -z-10 bg-bayou-deep/40 backdrop-blur-sm md:-inset-x-16 md:-inset-y-12"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, #000 12%, #000 88%, transparent), linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, #000 12%, #000 88%, transparent), linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
          />
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-white/90 md:text-base">
            Building A Youth-led Organic Upgrade
          </p>
          <h1 className="max-w-6xl font-anton text-[clamp(3.25rem,12vw,10rem)] uppercase leading-[0.88] tracking-[-0.025em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
            Project Bayou
          </h1>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-white drop-shadow-md md:text-xl">
            A youth-led effort to build awareness about water pollution and help our community better understand local waterways.
          </p>
          <a
            href="#what-we-do"
            className="mt-9 inline-flex w-fit items-center gap-3 text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:text-leaf focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="grid size-11 place-items-center rounded-full border border-white/70">
              <ArrowDown className="size-5" />
            </span>
            Explore the project
          </a>
        </div>
      </div>
    </section>
  )
}
