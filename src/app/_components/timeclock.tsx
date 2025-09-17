'use client';
import { useEffect, useState } from 'react';
import dayjs from 'dayjs';

export default function TimeClock() {
  const [time, setTime] = useState(dayjs().format('hh:mm:ss A'));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(dayjs().format('hh:mm:ss A'));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className="font-mono text-2xl text-white">{time}</p>
  );
}