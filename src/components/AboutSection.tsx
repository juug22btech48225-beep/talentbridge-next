'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { gsap, prefersReduced } from '@/lib/gsap';
import { TLink } from './PageTransition';
import Words from './Words';
import Fade from './Fade';
import Clock from './Clock';
import { CITIES, PRINCIPLES } from '@/lib/content';

/** Section 6 — about: oversized type, offset editorial images with parallax, principles and live city clocks. */
export default function AboutSection() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-par]').forEach((n) => {
        const amt = Number(n.dataset.par);
        gsap.fromTo(n, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: n.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      gsap.fromTo('.ab-big', { xPercent: 0 }, { xPercent: -22, ease: 'none', scrollTrigger: { trigger: '.ab-big', start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.utils.toArray<HTMLElement>('.ab-img').forEach((n) => {
        gsap.fromTo(n, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: n, start: 'top 85%', once: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden py-24 md:py-40" aria-labelledby="about-h">
      <div className="pad">
        <p className="eyebrow mb-6 flex items-center gap-3"><span className="inline-block h-px w-10 bg-accent" />About Talentbridge</p>
        <h2 id="about-h" className="text-mega max-w-[13ch] font-bold">
          <Words text="A Singapore *institution.* Built for the world." />
        </h2>
      </div>

      <div className="ab-big pointer-events-none mt-10 select-none whitespace-nowrap text-[clamp(7rem,26vw,26rem)] font-extrabold leading-none tracking-[-0.06em] outline-text" aria-hidden="true">
        TALENTBRIDGE — TALENTBRIDGE
      </div>

      <div className="pad mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="ab-img relative aspect-[4/5] overflow-hidden">
            <div data-par="8" className="absolute -inset-[10%]"><Image src="/img/sg-arch.jpg" alt="Singapore architecture" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" /></div>
          </div>
          <Fade className="mt-6 max-w-sm text-sm leading-relaxed text-paper/65">
            Operating within the MAS framework and registered with ACRA, we use Singapore as the gateway between global capital and enterprise partners.
          </Fade>
        </div>
        <div className="md:col-span-6 md:col-start-7 md:pt-40">
          <div className="ab-img relative aspect-[16/11] overflow-hidden">
            <div data-par="10" className="absolute -inset-[12%]"><Image src="/img/sg-night.jpg" alt="Singapore at night" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" /></div>
          </div>
          <Fade className="mt-10">
            <p className="serif-i text-3xl leading-tight md:text-5xl">&ldquo;Singapore is not where we happen to be. It is the strategic foundation everything we build is designed around.&rdquo;</p>
          </Fade>
        </div>
      </div>

      <div className="pad mt-24 md:mt-40">
        <ul className="border-t border-white/15">
          {PRINCIPLES.map((p, i) => (
            <Fade as="li" key={p.t} className="grid gap-3 border-b border-white/15 py-8 md:grid-cols-12 md:gap-8 md:py-10">
              <span className="font-mono text-xs tracking-widest text-mute md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-3xl font-bold tracking-[-0.03em] md:col-span-5 md:text-5xl">{p.t}</h3>
              <p className="max-w-lg leading-relaxed text-paper/70 md:col-span-5 md:col-start-8">{p.p}</p>
            </Fade>
          ))}
        </ul>
      </div>

      <div className="pad mt-24 md:mt-32">
        <p className="eyebrow mb-8">Five global cities · one governance</p>
        <Fade stagger as="ul" className="grid grid-cols-2 gap-px bg-white/10 md:grid-cols-5">
          {CITIES.map((c) => (
            <li key={c.n} className="group relative aspect-[4/5] overflow-hidden bg-ink p-4 md:p-5">
              <Image src={c.img} alt="" fill sizes="(min-width:768px) 20vw, 50vw" className="object-cover opacity-30 transition-all duration-700 group-hover:scale-105 group-hover:opacity-60" />
              <div className="relative flex h-full flex-col justify-between">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/70">{c.t}</span>
                <div>
                  <p className="text-xl font-bold tracking-tight md:text-2xl">{c.n}</p>
                  <p className="mt-1 font-mono text-sm text-paper/70"><Clock tz={c.tz} /></p>
                </div>
              </div>
            </li>
          ))}
        </Fade>
        <div className="mt-12">
          <TLink href="/about" className="btn-pill btn-ghost">More about us <ArrowUpRight size={16} /></TLink>
        </div>
      </div>
    </section>
  );
}
