import { ArrowUpRight } from 'lucide-react';
import { TLink } from './PageTransition';
import Mark from './Mark';
import Clock from './Clock';
import { COMPANIES, NAV, PRACTICES, SITE } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="pad relative overflow-hidden border-t border-white/10 bg-ink pb-8 pt-20 md:pt-28">
      <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <TLink href="/" aria-label="Talentbridge — home" className="flex items-center gap-5">
          <Mark className="h-16 w-16 md:h-24 md:w-24" />
          <span className="text-[clamp(2.2rem,6vw,5.5rem)] font-extrabold leading-[0.88] tracking-[-0.045em]">HUNT<br />GLOBAL</span>
        </TLink>
        <div className="max-w-sm text-sm text-mute">
          <p className="eyebrow mb-3">Singapore time</p>
          <p className="font-mono text-3xl text-paper"><Clock tz="Asia/Singapore" /></p>
          <p className="mt-4 leading-relaxed">{SITE.address}</p>
          <a href={`mailto:${SITE.email}`} className="mt-1 inline-flex items-center gap-1 text-paper hover:text-accent">{SITE.email}<ArrowUpRight size={15} /></a>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-10 border-t border-white/10 pt-10 text-sm md:grid-cols-4">
        <div>
          <p className="eyebrow mb-4">Navigate</p>
          <ul className="space-y-2">{NAV.map((n) => <li key={n.href}><TLink href={n.href} className="text-paper/80 hover:text-accent">{n.label}</TLink></li>)}</ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Portfolio</p>
          <ul className="space-y-2">{COMPANIES.map((c) => <li key={c.slug}><TLink href={`/work/${c.slug}`} className="text-paper/80 hover:text-accent">{c.name}</TLink></li>)}</ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Practice</p>
          <ul className="space-y-2">{PRACTICES.map((p) => <li key={p.slug}><TLink href={`/practices/${p.slug}`} className="text-paper/80 hover:text-accent">{p.t}</TLink></li>)}</ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="space-y-2">
            <li><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-accent">LinkedIn</a></li>
            <li><a href={`mailto:${SITE.email}`} className="text-paper/80 hover:text-accent">Email</a></li>
            <li><TLink href="/privacy" className="text-paper/80 hover:text-accent">Privacy Policy</TLink></li>
            <li><TLink href="/terms" className="text-paper/80 hover:text-accent">Terms &amp; Conditions</TLink></li>
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-mute md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} {SITE.legal}. All rights reserved.</span>
        <span>A Singapore institution. Built for the world.</span>
      </div>
    </footer>
  );
}
