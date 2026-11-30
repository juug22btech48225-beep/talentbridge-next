import Words from './Words';
import Fade from './Fade';
import Counter from './Counter';
import { STATS } from '@/lib/content';

/** Section 2 — editorial introduction with scroll-scrubbed words. */
export default function Manifesto() {
  return (
    <section className="pad relative py-28 md:py-44" aria-labelledby="intro-h">
      <p className="eyebrow mb-10 flex items-center gap-3"><span className="inline-block h-px w-10 bg-accent" />Who we are</p>
      <h2 id="intro-h" className="text-huge max-w-[18ch] font-bold md:max-w-[22ch]">
        <Words mode="scrub" text="We build the companies that define *industries.* A Singapore-headquartered technology holding group." />
      </h2>

      <div className="mt-20 grid gap-14 md:mt-32 md:grid-cols-12">
        <Fade className="md:col-span-5 md:col-start-1">
          <p className="max-w-md text-lg leading-relaxed text-paper/75 md:text-xl">
            We invest our own capital, operate from within, and hold proprietary IP designed to compound. Talentbridge is where permanent capital,
            deep technology and operating teams meet — governed from Singapore, delivered to the world.
          </p>
        </Fade>
        <Fade stagger className="grid grid-cols-2 gap-x-6 gap-y-12 md:col-span-6 md:col-start-7">
          {STATS.map((s) => (
            <div key={s.l} className="border-t border-white/15 pt-4">
              <p className="text-[clamp(3rem,7vw,6.5rem)] font-bold leading-none tracking-[-0.05em]"><Counter to={s.n} suffix={s.s} /></p>
              <p className="eyebrow mt-3">{s.l}</p>
            </div>
          ))}
        </Fade>
      </div>
    </section>
  );
}
