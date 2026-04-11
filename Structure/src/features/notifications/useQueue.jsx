import { useState } from 'react';
export function useQueue() {
  const [q, setQ] = useState([]);
  const enqueue = (msg) => setQ(prev => [...prev, msg]);
  const dequeue = () => setQ(prev => prev.slice(1));
  return { q, enqueue, dequeue };
}