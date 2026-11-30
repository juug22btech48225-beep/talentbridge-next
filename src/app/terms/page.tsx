import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Fade from '@/components/Fade';
import NextLink from '@/components/NextLink';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms of use for the Talentbridge platform and corporate resources.'
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms & Conditions"
        title="Terms of *use.*"
        lead="These terms govern your use of the Talentbridge platform and corporate resources. Talentbridge PTE Ltd is a Singapore-based investment holding company operating within the robust MAS framework."
        crumbs={[{ label: 'Terms & Conditions' }]}
      />
      <section className="pad pb-28 md:pb-40">
        <Fade className="max-w-2xl">
          <h2 className="mb-5 text-3xl font-bold tracking-tight">Intellectual property</h2>
          <p className="text-lg leading-relaxed text-paper/70">All proprietary technology, including patents filed across our portfolio (Biltflow, Replaice, HuntJobs, Skyforge), are protected intellectual property.</p>
        </Fade>
      </section>
      <NextLink href="/privacy" label="Privacy Policy" />
    </>
  );
}
