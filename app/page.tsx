import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { WhatWeDo } from '@/components/what-we-do'
import { FeatureSection } from '@/components/feature-section'
import { ImageBand } from '@/components/image-band'
import { Impact } from '@/components/impact'
import { Team } from '@/components/team'
import { Substack } from '@/components/substack'
import { GetInvolved, SiteFooter } from '@/components/get-involved'

export default function Page() {
  return (
    <main className="font-sans">
      <SiteNav />
      <Hero />
      <WhatWeDo />

      <FeatureSection
        id="the-bayou"
        eyebrow="The Bayou"
        title="A local waterway worth understanding."
        body={[
          'Bayous and waterways are part of the landscape of the Houston area. Their condition affects the surrounding environment and the communities that live nearby.',
          'Project Bayou is a youth-led effort focused on water-pollution awareness. The team is using education, community outreach, and research to help more people understand local waterways.',
        ]}
        image="/images/bayou-wildlife.png"
        alt="A great egret standing among native wetland plants at the edge of the bayou"
      />

      <ImageBand />

      <Team />
      <Impact />
      <Substack />
      <GetInvolved />
      <SiteFooter />
    </main>
  )
}
