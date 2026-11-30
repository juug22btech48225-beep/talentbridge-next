'use client';

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { gsap, prefersReduced, scrollToTarget } from '@/lib/gsap';
import Mark from './Mark';

type Nav = { go: (href: string) => void };
const Ctx = createContext<Nav>({ go: () => {} });

/** Curtain page transition: it wipes up over the page, the route changes underneath, then it wipes away. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const path = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    gsap.set(curtain.current, { yPercent: 100 });
  }, []);

  // new route mounted -> reveal
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    scrollToTarget(0, true);
    window.scrollTo(0, 0);
    gsap.to(curtain.current, {
      yPercent: -100, duration: prefersReduced() ? 0.01 : 0.85, delay: 0.15, ease: 'expo.inOut',
      onComplete: () => { gsap.set(curtain.current, { yPercent: 100 }); busy.current = false; }
    });
  }, [path]);

  const go = useCallback((href: string) => {
    if (busy.current) return;
    if (href === window.location.pathname) { scrollToTarget(0); return; }
    busy.current = true;
    gsap.to(curtain.current, {
      yPercent: 0, duration: prefersReduced() ? 0.01 : 0.7, ease: 'expo.inOut',
      onComplete: () => router.push(href)
    });
  }, [router]);

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div ref={curtain} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150] grid place-items-center bg-[#0c0c0c]" style={{ transform: 'translateY(100%)' }}>
        <Mark className="h-14 w-14 text-paper opacity-90" />
      </div>
    </Ctx.Provider>
  );
}

export const usePageNav = () => useContext(Ctx);

type Props = Omit<React.ComponentProps<typeof Link>, 'href'> & { href: string };

/** Internal link that plays the curtain transition. External, hash and modified clicks fall through. */
export function TLink({ href, onClick, children, ...rest }: Props) {
  const { go } = usePageNav();
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!href.startsWith('/') || href.startsWith('/#')) return;
        e.preventDefault();
        go(href);
      }}
    >
      {children}
    </Link>
  );
}
