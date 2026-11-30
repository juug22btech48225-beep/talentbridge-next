'use client';

import { useEffect, useState } from 'react';

/** Live local time for a given IANA zone. Renders a placeholder on the server to avoid hydration drift. */
export default function Clock({ tz, seconds = false }: { tz: string; seconds?: boolean }) {
  const [t, setT] = useState('--:--');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: seconds ? '2-digit' : undefined, hour12: false });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz, seconds]);
  return <span suppressHydrationWarning>{t}</span>;
}
