import { ArrowUpRight } from 'lucide-react';
import { TLink } from './PageTransition';

/** Big "next" call-to-action that closes an inner page. */
export default function NextLink({ href, label, kicker = 'Next' }: { href: string; label: string; kicker?: string }) {
  return (
    <TLink href={href} data-cursor="Go" className="group pad block border-t border-white/10 py-16 md:py-28">
      <p className="eyebrow mb-4">{kicker}</p>
      <p className="flex items-center justify-between gap-6 text-huge font-bold transition-transform duration-700 group-hover:translate-x-4">
        <span>{label}</span>
        <ArrowUpRight className="h-[0.7em] w-[0.7em] shrink-0 transition-transform duration-700 group-hover:-translate-y-2 group-hover:translate-x-2" strokeWidth={1.25} />
      </p>
    </TLink>
  );
}
