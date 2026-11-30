'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, prefersReduced } from '@/lib/gsap';
import Words from './Words';
import { TLink } from './PageTransition';

/** Full-bleed video hero for detail pages with scroll parallax. */
export default function PageHeroMedia({
  video, poster, eyebrow, title, lead, crumbs
}: { video: string; poster: string; eyebrow: string; title: string; lead?: string; crumbs: { label: string; href?: string }[] }) {
  const root = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReduced()) { vid.current?.pause(); return; }
    vid.current?.play().catch(() => {});
    const ctx = gsap.context(() => {
      gsap.to('.hm-bg', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hm-copy', { yPercent: -10, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: '75% top', scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden" aria-labelledby="page-h">
      <div className="hm-bg absolute inset-0">
        <Image src={poster} alt="" fill priority sizes="100vw" className="object-cover" />
        <video ref={vid} src={video} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />
      </div>
      <div className="hm-copy pad relative z-10 pb-14 pt-40 md:pb-20">
        <nav aria-label="Breadcrumb" className="eyebrow mb-8 flex flex-wrap items-center gap-3 text-paper/70">
          <TLink href="/" className="hover:text-paper">Talentbridge</TLink>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-3">
              <span className="h-px w-5 bg-white/30" />
              {c.href ? <TLink href={c.href} className="hover:text-paper">{c.label}</TLink> : <span className="text-paper" aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <p className="eyebrow mb-5 flex items-center gap-3 text-accent"><span className="inline-block h-px w-10 bg-accent" />{eyebrow}</p>
        <h1 id="page-h" className="text-mega max-w-[14ch] font-bold"><Words mode="load" text={title} /></h1>
        {lead && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/80 md:text-2xl">{lead}</p>}
      </div>
    </section>
  );
}
