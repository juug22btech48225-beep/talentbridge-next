'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { isFinePointer, prefersReduced } from '@/lib/gsap';

/**
 * Poster image + lazy video. On desktop the video plays on hover; on touch devices it plays while it is
 * mostly in view. Video is never fetched until needed, and never plays for reduced-motion users.
 */
export default function ProjectMedia({
  video, poster, alt, sizes = '100vw', priority = false, autoInView = false, className = '', hoverTarget
}: {
  video: string; poster: string; alt: string; sizes?: string; priority?: boolean; autoInView?: boolean; className?: string;
  /** element whose hover should drive playback (defaults to this component's own box) */
  hoverTarget?: React.RefObject<HTMLElement | null>;
}) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = vid.current;
    const host = hoverTarget?.current ?? box.current;
    if (!v || !host || prefersReduced()) return;

    const play = () => { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); };
    const stop = () => { v.pause(); setPlaying(false); };
    const onPlaying = () => setPlaying(true);
    v.addEventListener('playing', onPlaying);

    let io: IntersectionObserver | undefined;
    if (autoInView || !isFinePointer()) {
      io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : stop()), { threshold: 0.55 });
      io.observe(host);
    } else {
      host.addEventListener('pointerenter', play);
      host.addEventListener('pointerleave', stop);
      host.addEventListener('focusin', play);
      host.addEventListener('focusout', stop);
    }
    return () => {
      v.removeEventListener('playing', onPlaying);
      io?.disconnect();
      host.removeEventListener('pointerenter', play);
      host.removeEventListener('pointerleave', stop);
      host.removeEventListener('focusin', play);
      host.removeEventListener('focusout', stop);
    };
  }, [autoInView, hoverTarget]);

  return (
    <div ref={box} className={`relative h-full w-full overflow-hidden ${className}`}>
      <Image src={poster} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      <video
        ref={vid}
        src={video}
        muted loop playsInline preload="none"
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
