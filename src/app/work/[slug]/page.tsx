import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import PageHeroMedia from '@/components/PageHeroMedia';
import Words from '@/components/Words';
import Fade from '@/components/Fade';
import NextLink from '@/components/NextLink';
import { TLink } from '@/components/PageTransition';
import { COMPANIES, PRACTICES, company, nm } from '@/lib/content';

export function generateStaticParams() {
  return COMPANIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = company(slug);
  return c ? { title: c.full ?? c.name, description: c.desc } : {};
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = company(slug);
  if (!c) notFound();
  const i = COMPANIES.indexOf(c);
  const next = COMPANIES[(i + 1) % COMPANIES.length];
  const inPractices = PRACTICES.filter((p) => p.cos.includes(c.slug));

  return (
    <>
      <PageHeroMedia video={c.video} poster={c.poster} eyebrow={c.cat} title={c.full ?? c.name} lead={c.head}
        crumbs={[{ label: 'Work', href: '/work' }, { label: nm(c) }]} />

      <section className="pad grid gap-14 py-20 md:grid-cols-12 md:py-36" aria-label="Overview">
        <div className="md:col-span-3">
          <p className="eyebrow mb-6">Overview</p>
          {c.logo && (
            <div className="mb-8 inline-flex h-20 min-w-32 items-center rounded-sm bg-paper px-6 py-4">
              <Image src={c.logo} alt={`${c.name} logo`} width={160} height={60} className="h-full w-auto object-contain" />
            </div>
          )}
          <dl className="space-y-5 text-sm">
            <div><dt className="eyebrow mb-1">Sector</dt><dd className="text-paper/85">{c.cat}</dd></div>
            <div><dt className="eyebrow mb-1">Operating from</dt><dd className="text-paper/85">{c.loc}</dd></div>
            <div><dt className="eyebrow mb-1">Governance</dt><dd className="text-paper/85">Singapore</dd></div>
          </dl>
        </div>
        <div className="md:col-span-8 md:col-start-5">
          <h2 className="text-big font-bold"><Words text={c.desc} /></h2>
          <div className="mt-12 space-y-6 text-lg leading-relaxed text-paper/75">
            {c.body.map((p) => <Fade as="p" key={p.slice(0, 24)}>{p}</Fade>)}
          </div>
          <Fade as="ul" className="mt-12 flex flex-wrap gap-2">
            {c.chips.map((x) => <li key={x} className="rounded-full border border-white/25 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-paper/80">{x}</li>)}
          </Fade>
          <div className="mt-12 flex flex-wrap gap-3">
            {c.site && <a href={c.site} target="_blank" rel="noopener noreferrer" className="btn-pill btn-solid">{c.siteLabel} <ArrowUpRight size={16} /></a>}
            <TLink href="/contact" className="btn-pill btn-ghost">Enquire <ArrowUpRight size={16} /></TLink>
          </div>
        </div>
      </section>

      {inPractices.length > 0 && (
        <section className="pad border-t border-white/10 py-16 md:py-24" aria-label="Practice areas">
          <p className="eyebrow mb-8">Built through</p>
          <ul className="grid gap-px bg-white/10 md:grid-cols-4">
            {inPractices.map((p) => (
              <li key={p.slug} className="bg-ink">
                <TLink href={`/practices/${p.slug}`} className="group flex h-full flex-col justify-between gap-10 p-6 transition-colors hover:bg-char">
                  <span className="text-2xl font-bold tracking-tight">{p.t}</span>
                  <span className="flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.12em] text-mute">{p.lead}<ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></span>
                </TLink>
              </li>
            ))}
          </ul>
        </section>
      )}

      <NextLink href={`/work/${next.slug}`} label={next.full ?? next.name} kicker="Next project" />
    </>
  );
}
