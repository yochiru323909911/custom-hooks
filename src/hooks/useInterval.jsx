import { useEffect, useRef, useState } from "react";

function useInterval(callback, intervalMs, enabled) {
  const [isRunning, setIsRunning] = useState(false);
  const intervalId = useRef(null);

  const start = () => {
    if (!enabled) return
    intervalId.current = setInterval(() => {callback()}, intervalMs);
    setIsRunning(true);
  }

  const stop = () => {
    clearInterval(intervalId);
    setIsRunning(false);
  };

  useEffect(() => {
    !enabled ? stop() : isRunning ? start() : null;
  }, [enabled])

  return { start, stop, isRunning };
}

export default useInterval;