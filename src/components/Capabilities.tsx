'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { TLink } from './PageTransition';
import Words from './Words';
import { COMPANIES, PRACTICES, PRACTICE_BODY, nm } from '@/lib/content';

/** Section 4 — what we do: an interactive editorial index of the four practice areas. */
export default function Capabilities() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative bg-paper py-24 text-ink md:py-40" aria-labelledby="do-h">
      <div className="pad">
        <p className="eyebrow mb-6 flex items-center gap-3 !text-ink/55"><span className="inline-block h-px w-10 bg-ink" />What we do</p>
        <h2 id="do-h" className="text-huge max-w-[16ch] font-bold">
          <Words text="Capital, technology and *operating* capability." />
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70">{PRACTICE_BODY[0]}</p>
      </div>

      <div className="pad mt-16 grid gap-10 md:mt-28 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <ul className="border-t border-ink/20">
          {PRACTICES.map((p, i) => {
            const open = active === i;
            return (
              <li key={p.slug} className="border-b border-ink/20" onMouseEnter={() => window.matchMedia('(hover:hover)').matches && setActive(i)}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  aria-controls={`pr-${p.slug}`}
                  data-cursor={open ? undefined : 'Open'}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left md:py-8"
                >
                  <span className="flex items-baseline gap-5 md:gap-8">
                    <span className="font-mono text-xs tracking-widest text-ink/45">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`text-[clamp(1.7rem,4.2vw,4rem)] font-bold leading-[0.98] tracking-[-0.035em] transition-colors duration-500 ${open ? 'text-ink' : 'text-ink/35'}`}>{p.t}</span>
                  </span>
                  <Plus size={22} className={`mt-2 shrink-0 transition-transform duration-500 ${open ? 'rotate-45' : ''}`} />
                </button>
                <motion.div
                  id={`pr-${p.slug}`}
                  initial={false}
                  animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                  aria-hidden={!open}
                >
                  <div className="pb-8 pl-0 md:pl-[3.7rem]">
                    <p className="serif-i mb-3 text-2xl text-ink/80 md:text-3xl">{p.lead}</p>
                    <p className="max-w-lg leading-relaxed text-ink/70">{p.p}</p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <TLink href={`/practices/${p.slug}`} tabIndex={open ? 0 : -1} className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] hover:text-accent">
                        Read more <ArrowUpRight size={15} />
                      </TLink>
                      <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink/50">
                        {p.cos.map((s) => nm(COMPANIES.find((c) => c.slug === s)!)).join(' · ')}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ul>

        <div className="relative hidden md:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-ink">
            <AnimatePresence mode="sync">
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.12 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image src={PRACTICES[active].img} alt="" fill sizes="40vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 p-6 text-paper">
              <p className="eyebrow !text-paper/70">{String(active + 1).padStart(2, '0')} — Practice</p>
              <p className="mt-2 text-2xl font-bold tracking-tight">{PRACTICES[active].t}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
