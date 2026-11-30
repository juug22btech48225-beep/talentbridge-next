'use client';

import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TLink } from './PageTransition';
import ProjectMedia from './ProjectMedia';
import Fade from './Fade';
import type { Company } from '@/lib/content';

/** Card used on the Work index: hover (or in-view on touch) plays a short preview of the place the company operates from. */
export default function ProjectCard({ c, i }: { c: Company; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <Fade className={i % 2 ? 'md:mt-32' : ''}>
      <TLink ref={ref} href={`/work/${c.slug}`} data-cursor="View" className="group block" aria-label={`${c.name} — ${c.cat}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-char">
          <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-105">
            <ProjectMedia video={c.video} poster={c.poster} alt="" sizes="(min-width:768px) 48vw, 100vw" hoverTarget={ref} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/85">{String(i + 1).padStart(2, '0')}</span>
          <span className="absolute right-4 top-4 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/85">{c.foot}</span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h2 className="text-4xl font-bold leading-none tracking-[-0.04em] md:text-[clamp(2.2rem,4.8vw,4.5rem)]">{c.name}</h2>
            <p className="eyebrow mt-3">{c.cat}</p>
          </div>
          <ArrowUpRight className="mt-1 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" size={30} strokeWidth={1.4} />
        </div>
        <p className="mt-4 max-w-md text-paper/65">{c.desc}</p>
      </TLink>
    </Fade>
  );
}
