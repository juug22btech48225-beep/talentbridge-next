import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import Fade from '@/components/Fade';
import NextLink from '@/components/NextLink';
import { POST } from '@/lib/content';

export function generateStaticParams() {
  return [{ slug: POST.slug }];
}

export const metadata: Metadata = { title: POST.t, description: POST.d };

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== POST.slug) notFound();
  return (
    <>
      <PageHero
        eyebrow={`Article · ${POST.year} · 3 min read`}
        title={POST.t}
        lead={POST.d}
        crumbs={[{ label: 'Insights', href: '/insights' }, { label: 'Article' }]}
      />
      <article className="pad pb-28 md:pb-40">
        <div className="mx-auto max-w-2xl space-y-8 text-lg leading-[1.75] text-paper/80 md:text-xl">
          {POST.body.map((p, i) => (
            <Fade as="p" key={i} className={i === 0 ? 'text-2xl font-medium leading-snug text-paper md:text-3xl' : ''}>{p}</Fade>
          ))}
        </div>
      </article>
      <NextLink href="/insights" label="All insights" kicker="Back to" />
    </>
  );
}
