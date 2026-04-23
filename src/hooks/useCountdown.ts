import { useEffect, useState } from 'react';

export interface CountdownParts {
  total: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function compute(targetMs: number): CountdownParts {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const s = Math.floor(diff / 1000);
  const days = Math.floor(s / 86400);
  const hours = Math.floor((s % 86400) / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  return { total: diff, days, hours, minutes, seconds, expired: false };
}

export function useCountdown(targetIso: string): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const [parts, setParts] = useState<CountdownParts>(() => compute(targetMs));

  useEffect(() => {
    setParts(compute(targetMs));
    const id = window.setInterval(() => setParts(compute(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return parts;
}
