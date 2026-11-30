'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { TLink } from './PageTransition';
import Mark from './Mark';
import Magnetic from './Magnetic';
import { NAV, SITE } from '@/lib/content';

type L = { stop: () => void; start: () => void };
const lenis = () => (window as unknown as { __lenis?: L }).__lenis;

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (open) { lenis()?.stop(); document.body.style.overflow = 'hidden'; }
    else { lenis()?.start(); document.body.style.overflow = ''; }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className="pad fixed inset-x-0 top-0 z-[80] flex items-center justify-between py-5 text-white mix-blend-difference md:py-7">
        <TLink href="/" className="flex items-center gap-3" aria-label="Talentbridge — home">
          <Mark className="h-8 w-8" accent={false} />
          <span className="hidden font-sans text-[0.8rem] font-extrabold leading-[0.95] tracking-[0.16em] sm:block">HUNT<br />GLOBAL</span>
        </TLink>
        <Magnetic>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="group flex items-center gap-3 rounded-full px-3 py-2 font-mono text-[0.72rem] uppercase tracking-[0.16em]"
          >
            <span>{open ? 'Close' : 'Menu'}</span>
            <span className="relative block h-3 w-6" aria-hidden="true">
              <i className={`absolute left-0 h-px w-full bg-white transition-all duration-500 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <i className={`absolute left-0 top-1.5 h-px w-full bg-white transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
              <i className={`absolute left-0 h-px w-full bg-white transition-all duration-500 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </Magnetic>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Site navigation"
            className="fixed inset-0 z-[70] overflow-y-auto bg-[#0a0a0a]"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="pad flex min-h-full flex-col justify-between gap-10 pb-8 pt-28 md:grid md:grid-cols-[1.6fr_1fr] md:gap-16 md:pt-32">
              <ul className="flex flex-col">
                {NAV.map((n, i) => (
                  <li key={n.href} className="overflow-hidden border-b border-white/10">
                    <motion.div
                      initial={{ y: '110%' }} animate={{ y: 0 }} exit={{ y: '110%' }}
                      transition={{ duration: 0.9, delay: 0.25 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <TLink
                        href={n.href}
                        data-cursor="Go"
                        className={`group flex items-baseline justify-between py-3 text-[clamp(2.2rem,6.4vw,5.6rem)] font-bold leading-none tracking-[-0.04em] transition-colors hover:text-accent md:py-4 ${path.startsWith(n.href) ? 'text-accent' : 'text-paper'}`}
                      >
                        <span>{n.label}</span>
                        <span className="font-mono text-xs tracking-widest text-mute">{String(i + 1).padStart(2, '0')}</span>
                      </TLink>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <motion.div
                className="flex flex-col justify-end gap-8 text-sm text-mute"
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.7, duration: 0.8 } }} exit={{ opacity: 0 }}
              >
                <div>
                  <p className="eyebrow mb-3">Talentbridge</p>
                  <p className="max-w-xs leading-relaxed text-paper/80">Singapore&apos;s global technology holding group. A Singapore institution. Built for the world.</p>
                </div>
                <div className="space-y-2">
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 text-paper hover:text-accent">{SITE.email}<ArrowUpRight size={16} /></a>
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-paper hover:text-accent">LinkedIn<ArrowUpRight size={16} /></a>
                  <p>{SITE.address}</p>
                </div>
              </motion.div>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="sr-only"><X size={1} />Close menu</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
