'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReduced } from '@/lib/gsap';
import { TLink } from './PageTransition';
import Words from './Words';
import { company } from '@/lib/content';

const STEPS = [
  { k: 'Overview', t: 'One intelligent agentic workflow.', p: 'BiltFlow OS™ is designed to unify the fragmented construction industry — connecting every team, document, estimate, and supplier.' },
  { k: 'Beginning', t: 'Site discovery.', p: 'Every project starts with commercial intelligence and data modeling, so decisions are grounded from the first day on site.' },
  { k: 'In between', t: 'Transparency and control.', p: 'Operational oversight brings unprecedented transparency and control to complex projects, across teams and suppliers.' },
  { k: 'End', t: 'Project closeout.', p: 'Biltflow orchestrates everything from site discovery to project closeout, operating globally.' }
];

/** Section 5 — featured project experience: a pinned, scroll-driven case study of Biltflow. */
export default function FeaturedCase() {
  const root = useRef<HTMLElement>(null);
  const c = company('biltflow')!;

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReduced()) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const steps = gsap.utils.toArray<HTMLElement>('.fc-step');
      gsap.set(steps, { opacity: 0, y: 40 });
      gsap.set(steps[0], { opacity: 1, y: 0 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: '+=320%', pin: true, scrub: 0.7, anticipatePin: 1 }
      });
      tl.fromTo('.fc-frame', { clipPath: 'inset(18% 26% 18% 26%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
        .fromTo('.fc-img', { scale: 1.35 }, { scale: 1.02, duration: 4 }, 0)
        .to('.fc-progress', { scaleY: 1, duration: 4 }, 0);
      steps.forEach((s, i) => {
        if (i === 0) return;
        const at = i * 1.1;
        tl.to(steps[i - 1], { opacity: 0, y: -40, duration: 0.4 }, at - 0.1).to(s, { opacity: 1, y: 0, duration: 0.4 }, at + 0.1);
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="relative bg-ink" aria-labelledby="fc-h">
      {/* desktop: pinned stage */}
      <div className="relative hidden h-screen w-full overflow-hidden md:block">
        <div className="fc-frame absolute inset-0">
          <Image src="/img/pr-construction.jpg" alt="Construction site" fill sizes="100vw" className="fc-img object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
        </div>
        <div className="pad relative z-10 flex h-full flex-col justify-between py-24">
          <div className="flex items-start justify-between">
            <p className="eyebrow flex items-center gap-3 text-paper/80"><span className="inline-block h-px w-10 bg-accent" />Featured project</p>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/70">{c.cat}</p>
          </div>
          <div className="relative grid grid-cols-12 items-end gap-8">
            <div className="col-span-7">
              <h2 id="fc-h" className="text-huge font-bold">Biltflow</h2>
              <div className="relative mt-8 h-44 max-w-xl">
                {STEPS.map((s) => (
                  <div key={s.k} className="fc-step absolute inset-0">
                    <p className="eyebrow mb-3 !text-accent">{s.k}</p>
                    <p className="serif-i text-4xl leading-tight">{s.t}</p>
                    <p className="mt-3 max-w-md text-paper/75">{s.p}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-4 col-start-9 flex items-end justify-between gap-8">
              <span className="relative h-40 w-px bg-white/20" aria-hidden="true"><span className="fc-progress absolute inset-0 origin-top scale-y-0 bg-accent" /></span>
              <div className="flex-1">
                <ul className="mb-6 flex flex-wrap gap-2">
                  {c.chips.map((x) => <li key={x} className="rounded-full border border-white/25 px-3 py-1.5 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-paper/80">{x}</li>)}
                </ul>
                <TLink href="/work/biltflow" className="btn-pill btn-solid">Read the case <ArrowUpRight size={16} /></TLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* mobile: stacked storytelling, no pinning */}
      <div className="md:hidden">
        <div className="relative h-[60svh] overflow-hidden">
          <Image src="/img/pr-construction.jpg" alt="Construction site" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/40" />
          <p className="eyebrow pad absolute left-0 top-24 flex items-center gap-3 text-paper/80"><span className="inline-block h-px w-8 bg-accent" />Featured project</p>
          <h2 className="pad absolute bottom-4 left-0 text-huge font-bold">Biltflow</h2>
        </div>
        <div className="pad space-y-10 py-12">
          {STEPS.map((s) => (
            <div key={s.k} className="border-t border-white/15 pt-5">
              <p className="eyebrow mb-3 !text-accent">{s.k}</p>
              <p className="serif-i text-3xl leading-tight">{s.t}</p>
              <p className="mt-3 text-paper/70">{s.p}</p>
            </div>
          ))}
          <ul className="flex flex-wrap gap-2">{c.chips.map((x) => <li key={x} className="rounded-full border border-white/25 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-paper/80">{x}</li>)}</ul>
          <TLink href="/work/biltflow" className="btn-pill btn-solid">Read the case <ArrowUpRight size={16} /></TLink>
        </div>
      </div>
    </section>
  );
}
