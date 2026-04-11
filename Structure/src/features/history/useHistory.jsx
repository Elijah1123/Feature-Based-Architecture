import { useState } from 'react';
export function useHistory(initial) {
  const [stack, setStack] = useState([initial]);
  const [index, setIndex] = useState(0);
  const push = (val) => {
    const next = stack.slice(0, index + 1);
    setStack([...next, val]);
    setIndex(next.length);
  };
  const undo = () => setIndex(i => Math.max(0, i - 1));
  return { current: stack[index], push, undo, canUndo: index > 0 };
}