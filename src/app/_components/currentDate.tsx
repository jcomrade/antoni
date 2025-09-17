'use client';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

export default function CurrentDateInfo() {
  const [now, setNow] = useState(dayjs());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(dayjs());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const month = now.format('MMMM');    // Full month name (e.g. July)
  const day = now.format('DD');        // Day of the month (e.g. 30)
  const year = now.format('YYYY');     // Year (e.g. 2025)
  const weekday = now.format('dddd');  // Weekday name (e.g. Wednesday)

  return (
    <div className="text-white space-y-1 font-mono text-2xl">
      <p>{weekday}, {month} {day}, {year}</p>
    </div>
  );
}
