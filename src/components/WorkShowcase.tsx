'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReduced } from '@/lib/gsap';
import { TLink } from './PageTransition';
import ProjectMedia from './ProjectMedia';
import Words from './Words';
import Fade from './Fade';
import { COMPANIES, type Company } from '@/lib/content';

const LAYOUTS = ['md:w-full', 'md:w-[82%] md:ml-auto', 'md:w-full', 'md:w-[82%]', 'md:w-full'];

function Panel({ c, i }: { c: Company; i: number }) {
  const root = useRef<HTMLAnchorElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      // image reveal: the frame opens from an inset window as it scrolls in
      gsap.fromTo(frame.current, { clipPath: 'inset(14% 10% 14% 10%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 35%', scrub: true }
      });
      // inner parallax
      gsap.fromTo('.p-media', { yPercent: -7, scale: 1.18 }, {
        yPercent: 7, scale: 1.08, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <TLink
      ref={root}
      href={`/work/${c.slug}`}
      data-cursor="View"
      className={`group relative block ${LAYOUTS[i % LAYOUTS.length]}`}
      aria-label={`${c.name} — ${c.cat}`}
    >
      <div ref={frame} className="relative h-[68svh] min-h-[420px] w-full overflow-hidden bg-char md:h-[82vh]">
        <div className="p-media absolute inset-0 will-change-transform">
          <ProjectMedia video={c.video} poster={c.poster} alt="" sizes="(min-width:768px) 90vw, 100vw" hoverTarget={root} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/35 transition-opacity duration-700 group-hover:opacity-80" />

        <div className="pad absolute inset-x-0 top-0 flex items-start justify-between pt-5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/80">
          <span>{String(i + 1).padStart(2, '0')} / {String(COMPANIES.length).padStart(2, '0')}</span>
          <span className="text-right">{c.loc}</span>
        </div>

        <div className="pad absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 pb-6 md:pb-9">
          <div>
            <p className="eyebrow mb-3 text-paper/70">{c.cat}</p>
            <h3 className="text-[clamp(2.3rem,7vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.045em] transition-transform duration-700 ease-out group-hover:translate-x-3">
              {c.name}
            </h3>
          </div>
          <span className="mb-1 hidden h-16 w-16 shrink-0 place-items-center rounded-full border border-white/40 transition-all duration-500 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-black sm:grid md:h-20 md:w-20">
            <ArrowUpRight size={26} />
          </span>
        </div>
      </div>
    </TLink>
  );
}

/** Section 3 — selected works: full-width media panels with hover-to-preview video. */
export default function WorkShowcase() {
  return (
    <section id="work" className="relative scroll-mt-0 py-20 md:py-32" aria-labelledby="work-h">
      <div className="pad mb-14 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-6 flex items-center gap-3"><span className="inline-block h-px w-10 bg-accent" />Selected works</p>
          <h2 id="work-h" className="text-huge font-bold"><Words text="Companies built for *long-term* relevance." className="block max-w-[14ch]" /></h2>
        </div>
        <Fade className="max-w-xs text-sm leading-relaxed text-paper/65">
          Technology, construction intelligence, talent, robotics and property platforms operating globally. Hover a project to preview the place it operates from.
        </Fade>
      </div>

      <div className="pad flex flex-col gap-10 md:gap-24">
        {COMPANIES.map((c, i) => <Panel key={c.slug} c={c} i={i} />)}
      </div>

      <div className="pad mt-16 flex justify-center">
        <TLink href="/work" className="btn-pill btn-ghost">All work <ArrowUpRight size={16} /></TLink>
      </div>
    </section>
  );
}
