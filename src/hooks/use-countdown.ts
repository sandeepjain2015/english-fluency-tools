"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useCountdown(durationSeconds: number, onExpire: () => void) {
  const [remaining, setRemaining] = useState(durationSeconds);
  const [running, setRunning] = useState(false);
  const onExpireRef = useRef(onExpire);
  const expiredRef = useRef(false);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (!running) return undefined;
    const interval = window.setInterval(() => {
      setRemaining(current => {
        if (current <= 1) {
          window.clearInterval(interval);
          setRunning(false);
          if (!expiredRef.current) {
            expiredRef.current = true;
            window.setTimeout(() => onExpireRef.current(), 0);
          }
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  const start = useCallback(() => { expiredRef.current = false; setRemaining(durationSeconds); setRunning(true); }, [durationSeconds]);
  const pause = useCallback(() => setRunning(false), []);
  const resume = useCallback(() => { if (remaining > 0) setRunning(true); }, [remaining]);
  const reset = useCallback((nextDuration = durationSeconds) => { setRunning(false); expiredRef.current = false; setRemaining(Math.max(0, nextDuration)); }, [durationSeconds]);

  return { remaining, running, start, pause, resume, reset };
}
