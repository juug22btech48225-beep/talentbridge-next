import Words from './Words';
import Fade from './Fade';
import { TLink } from './PageTransition';

/** Shared hero for inner pages: breadcrumb, oversized masked title, lead paragraph. */
export default function PageHero({
  eyebrow, title, lead, crumbs = [], children
}: { eyebrow: string; title: string; lead?: string; crumbs?: { label: string; href?: string }[]; children?: React.ReactNode }) {
  return (
    <section className="pad relative overflow-hidden pb-16 pt-40 md:pb-28 md:pt-56" aria-labelledby="page-h">
      <div className="pointer-events-none absolute -right-[20%] -top-[30%] -z-10 h-[70vmax] w-[70vmax] rounded-full bg-accent/10 blur-[140px]" aria-hidden="true" />
      <nav aria-label="Breadcrumb" className="eyebrow mb-8 flex flex-wrap items-center gap-3">
        <TLink href="/" className="hover:text-paper">Talentbridge</TLink>
        {crumbs.map((c) => (
          <span key={c.label} className="flex items-center gap-3">
            <span className="h-px w-5 bg-white/25" />
            {c.href ? <TLink href={c.href} className="hover:text-paper">{c.label}</TLink> : <span className="text-paper/80" aria-current="page">{c.label}</span>}
          </span>
        ))}
      </nav>
      <p className="eyebrow mb-6 flex items-center gap-3 text-accent"><span className="inline-block h-px w-10 bg-accent" />{eyebrow}</p>
      <h1 id="page-h" className="text-huge max-w-[17ch] font-bold">
        <Words mode="load" text={title} />
      </h1>
      {lead && <Fade className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75 md:text-xl" delay={0.2}><p>{lead}</p></Fade>}
      {children}
    </section>
  );
}
