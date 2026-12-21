import { SubstackEmbed } from '@/components/substack-embed'

const articles = [
  {
    title: 'A primer to thermal pollution',
    description:
      'Project BAYOU is all about addressing thermal pollution, but what is it? What are its effects? Read more to find out!',
    url: 'https://projectbayou.substack.com/p/a-primer-to-thermal-pollution',
  },
  {
    title: 'A quick guide to connecting sensor feeds to a website',
    description:
      'Any environmental monitoring effort produces lots of data points, sensor feeds, and information in general, but how do you transform those outputs into a visual dashboard?',
    url: 'https://projectbayou.substack.com/p/a-quick-guide-to-connecting-sensor',
  },
  {
    title: 'Water quality: sensors and metrics',
    description: 'So many units, gadgets, and concepts!',
    url: 'https://projectbayou.substack.com/p/water-quality-sensors-and-metrics',
  },
  {
    title: 'Thermal Pollution’s Impact on Humans',
    description:
      'We often think of thermal pollution as an ecosystem issue, but it affects us too.',
    url: 'https://projectbayou.substack.com/p/thermal-pollutions-impact-on-humans',
  },
  {
    title: 'Long-term solutions for thermal pollution',
    description:
      'Tackling thermal pollution requires sustainable solutions and sustained effort.',
    url: 'https://projectbayou.substack.com/p/long-term-solutions-for-thermal-pollution',
  },
]

export function Substack() {
  return (
    <section id="articles" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-bayou">
              Project writing
            </p>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black leading-[0.95] tracking-[-0.02em] text-foreground">
              Articles from Project Bayou.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Explore the team’s writing on thermal pollution, water quality, and environmental monitoring.
            </p>
          </div>
          <a
            href="https://projectbayou.substack.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-full bg-bayou-deep px-7 py-4 font-semibold text-white transition-colors hover:bg-bayou focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bayou"
          >
            Visit on Substack
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {articles.map((article) => (
            <article
              key={article.url}
              className="substack-article rounded-2xl border border-border bg-white p-5 shadow-sm md:p-7"
            >
              <SubstackEmbed
                slug={article.url.split('/p/')[1]}
                title={article.title}
              />
              <noscript>
                <p lang="en">{article.title} by Project Bayou</p>
                <p>{article.description}</p>
                <a href={article.url}>Read on Substack</a>
              </noscript>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#f1f3eb] p-6 md:flex-row md:items-center md:p-8">
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground">
              Get new Project Bayou articles.
            </h3>
            <p className="mt-2 text-muted-foreground">
              Subscribe to the publication on Substack for future posts.
            </p>
          </div>
          <a
            href="https://projectbayou.substack.com/subscribe"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-bayou-deep px-6 py-3 font-semibold text-bayou-deep transition-colors hover:bg-bayou-deep hover:text-white"
          >
            Subscribe
          </a>
        </div>
      </div>
    </section>
  )
}
