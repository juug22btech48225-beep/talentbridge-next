import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/ProjectCard';
import NextLink from '@/components/NextLink';
import { COMPANIES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Companies built for long-term relevance — technology, construction intelligence, talent, robotics and property platforms operating globally.'
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio & divisions"
        title="Companies built for *long-term* relevance."
        lead="Our portfolio comprises technology, construction intelligence, talent, robotics and property-related platforms operating globally."
        crumbs={[{ label: 'Work' }]}
      />
      <section className="pad grid gap-x-8 gap-y-20 pb-28 md:grid-cols-2 md:pb-44" aria-label="Portfolio companies">
        {COMPANIES.map((c, i) => <ProjectCard key={c.slug} c={c} i={i} />)}
      </section>
      <NextLink href="/practices" label="How we build" />
    </>
  );
}
