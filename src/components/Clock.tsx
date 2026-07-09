import { useEffect, useState } from 'react';

function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

export function Clock() {
  const now = useNow(1000);
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
  return (
    <div className="text-right">
      <div className="text-2xl font-semibold text-[#e6ecff] tabular-nums">{time}</div>
      <div className="text-xs text-[#9fb0e0]">{date}</div>
    </div>
  );
}

export function BigClock() {
  const now = useNow(1000);
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString([], {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  return (
    <div>
      <div className="text-5xl font-bold text-[#e6ecff] tabular-nums leading-none">{time}</div>
      <div className="mt-2 text-sm text-[#9fb0e0]">{date}</div>
    </div>
  );
}
