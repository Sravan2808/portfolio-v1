"use client";
import { useEffect, useState } from "react";

const Time = () => {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    const initial = window.setTimeout(() => setTime(new Date()), 0);
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  if (!time) {
    return <span className="font-mono text-xs text-[var(--clock)] sm:text-sm">--:--:--</span>;
  }

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0");

  return (
    <span className="font-mono text-xs text-[var(--clock)] sm:text-sm">
      {hours}:{minutes}:{seconds}
    </span>
  );
};

export default Time;
