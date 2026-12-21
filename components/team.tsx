const members = [
  { name: 'Neil', role: 'Co-project lead' },
  { name: 'Pete', role: 'Co-project lead' },
  { name: 'Nathan', role: 'Secretary / treasurer and social media' },
  { name: 'Harshil', role: 'Social media and connections' },
  { name: 'Wyatt', role: 'Graphic design, artistic direction, social media, and outreach' },
  { name: 'Gavin', role: 'Graphic design, artistic direction, social media, and outreach' },
  { name: 'Roy', role: 'Website and electronics' },
  { name: 'Rexford', role: 'Data collection and simulations' },
  { name: 'Derek', role: 'General purpose' },
]

export function Team() {
  return (
    <section id="team" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-bayou">The people behind the project</p>
        <h2 className="max-w-4xl font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black leading-[0.95] tracking-[-0.02em] text-foreground">A youth-led team working on local water awareness.</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Project Bayou, short for Building A Youth-led Organic Upgrade, brings together students working on community outreach, research, data collection, and project development.</p>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <div key={member.name} className="rounded-2xl border border-border bg-white/60 p-6">
              <h3 className="font-display text-2xl font-bold text-foreground">{member.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
