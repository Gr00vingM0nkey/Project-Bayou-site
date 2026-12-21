const activities = [
  {
    date: 'August 22',
    name: 'First team meeting',
    detail: 'Met at West Pearland Library, created the planning document, assigned team roles, discussed project goals, and assigned initial tasks for social media, the website, and outreach emails.',
  },
  {
    date: 'September 13',
    name: 'DD4 meeting',
    detail: 'Spoke with an engineer about potential obstacles to permanent fixtures, discussed temporary sensor work, and learned more about the extent of concrete usage.',
  },
  {
    date: 'September 23',
    name: 'Bayou City Waterkeeper meeting',
    detail: 'The planning notes record a conversation with Michael about possible opportunities. The notes do not specify whether this item was completed.',
  },
  {
    date: 'October 27',
    name: 'PJHW visit',
    detail: 'Presented Project Bayou to approximately 40 kids through FPS. The visit included a Kahoot, a project introduction, a survey, and a hot-water and food-coloring demonstration about thermal pollution.',
  },
  {
    date: 'November 26',
    name: 'Turkey Trot',
    detail: 'Spoke with at least 50 people about the project, gained five Instagram followers, and met Constable Buck Stevens and Kate Hallenbeck.',
  },
  {
    date: 'December 6',
    name: 'Bay Area Farmers Market',
    detail: 'Joined the market as a guest vendor in Houston, spoke with around 15 visitors, and handed out flyers.',
  },
  {
    date: 'December 12',
    name: 'Tour des Lites',
    detail: 'Talked with around 25 people, met Buck Stevens and Julie Waguespack, and handed out candy canes.',
  },
]

const upcoming = [
  { date: 'December 15', name: "Roger’s visit" },
  { date: 'December 19', name: 'OPFM #1' },
  { date: 'January 3', name: 'BAFM #2' },
  { date: 'January 16', name: 'OPFM #2' },
]

export function Impact() {
  return (
    <section id="impact" className="bg-bayou-deep py-24 text-white md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-leaf">Community outreach</p>
        <h2 className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black leading-[0.95] tracking-[-0.02em]">Taking water awareness into the community.</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">The team has introduced Project Bayou at local events and youth programs. These activities create opportunities to explain the project, share information, and hear from community members.</p>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {activities.map((activity) => (
            <article key={activity.name} className="rounded-2xl border border-white/15 bg-white/5 p-7 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">{activity.date}</p>
              <h3 className="mt-3 font-display text-2xl font-bold">{activity.name}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{activity.detail}</p>
            </article>
          ))}
        </div>
        <div className="mt-14 border-t border-white/15 pt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">On the calendar</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map((item) => (
              <div key={item.name} className="rounded-xl border border-white/15 px-5 py-4">
                <p className="text-sm text-white/55">{item.date}</p>
                <p className="mt-1 font-semibold">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-8 text-sm text-white/55">Dates are shown without a year because the project calendar provided did not specify one.</p>
      </div>
    </section>
  )
}
