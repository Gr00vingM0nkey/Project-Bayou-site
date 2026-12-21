import { ShareButton } from "@/components/share-button"

export function GetInvolved() {
  return (
    <section id="spread-awareness" className="relative overflow-hidden bg-background">
      <div className="relative min-h-[80svh]">
        <img
          src="/images/bayou-restoration.png"
          alt="Native trees planted along the grassy banks of an urban bayou"
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-bayou-deep/70" />
        <div className="relative mx-auto flex min-h-[80svh] max-w-[1400px] flex-col justify-center px-5 py-24 md:px-10">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-leaf">
            Spread Awareness
          </p>
          <h2 className="max-w-4xl font-display text-[clamp(2.5rem,7vw,6rem)] font-black leading-[0.9] tracking-[-0.02em] text-white text-balance">
            Know the bayou. Share its story.
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/85 md:text-xl">
          Project Bayou is a youth-led water-pollution awareness project. Follow the team’s work, read its articles, and share its updates with people in your community.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="https://www.instagram.com/project_bayou/" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-leaf px-7 py-4 font-semibold text-bayou-deep transition-transform hover:-translate-y-0.5">Follow on Instagram</a>
            <a href="https://projectbayou.substack.com" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/60 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10">Read the articles</a>
            <a href="mailto:projectbayou2026@gmail.com" className="inline-flex items-center rounded-full border border-white/60 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/10">Email the team</a>
            <ShareButton />
          </div>
        </div>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="bg-bayou-deep text-white">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-10">
        <div className="flex flex-col justify-between gap-10 border-b border-white/15 pb-12 md:flex-row md:items-end">
          <p className="font-display text-4xl font-black tracking-tight md:text-6xl">
            Project Bayou
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3">
            <a href="#what-we-do" className="text-white/70 transition-colors hover:text-white">
              What We Do
            </a>
            <a href="#the-bayou" className="text-white/70 transition-colors hover:text-white">
              The Bayou
            </a>
            <a href="#team" className="text-white/70 transition-colors hover:text-white">Team</a>
            <a href="#impact" className="text-white/70 transition-colors hover:text-white">Outreach</a>
            <a href="#articles" className="text-white/70 transition-colors hover:text-white">Articles</a>
            <a href="#spread-awareness" className="text-white/70 transition-colors hover:text-white">
              Spread Awareness
            </a>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-8 text-sm text-white/50 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Project Bayou. A community environmental initiative.</p>
          <div className="flex flex-wrap gap-5">
            <a href="https://github.com/Gr00vingM0nkey/Project-Bayou-site" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
            <a href="https://www.instagram.com/project_bayou/" target="_blank" rel="noreferrer" className="hover:text-white">Instagram</a>
            <a href="https://projectbayou.substack.com" target="_blank" rel="noreferrer" className="hover:text-white">Substack</a>
            <a href="mailto:projectbayou2026@gmail.com" className="hover:text-white">Email</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
