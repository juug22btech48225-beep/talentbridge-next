import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Fade from '@/components/Fade';
import NextLink from '@/components/NextLink';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Institutional data governance — Singapore PDPA and GDPR.'
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy Policy"
        title="Institutional data *governance.*"
        lead="As an ACRA-registered Singapore institution operating globally, Talentbridge PTE Ltd adheres to the strictest international data protection standards, including the Singapore PDPA and GDPR."
        crumbs={[{ label: 'Privacy Policy' }]}
      />
      <section className="pad pb-28 md:pb-40">
        <Fade className="max-w-2xl">
          <h2 className="mb-5 text-3xl font-bold tracking-tight">Enterprise-grade security</h2>
          <p className="text-lg leading-relaxed text-paper/70">Our commitment to enterprise-grade security means your data is managed with the same rigor we apply to our proprietary IP and capital operations.</p>
        </Fade>
      </section>
      <NextLink href="/terms" label="Terms & Conditions" />
    </>
  );
}
