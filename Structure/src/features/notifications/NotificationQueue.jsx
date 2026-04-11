import { useQueue } from './useQueue';
import { Q_COLORS } from './constants';

export default function NotificationQueue() {
  const { q, enqueue, dequeue } = useQueue();
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold mb-2">Queues (FIFO)</h2>
      <button onClick={() => { enqueue(`Task ${q.length+1}`); setTimeout(dequeue, 2000); }} 
              className="w-full py-1 bg-blue-600 text-white rounded text-sm mb-4">Enqueue Task</button>
      <div className="space-y-1">
        {q.map((t, i) => (
          <div key={i} className={`p-2 text-xs rounded border ${i === 0 ? Q_COLORS : 'bg-slate-50 opacity-50'}`}>
            {t} {i === 0 && "(Processing...)"}
          </div>
        ))}
      </div>
    </div>
  );
}