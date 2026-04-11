import { useState } from 'react';

export default function TodoApp() {
  const [items, setItems] = useState([{ id: 1, text: 'Review Array Methods' }]);
  
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold mb-4">Arrays (Linear)</h2>
      <button 
        onClick={() => setItems([...items, { id: Date.now(), text: 'New Item' }])}
        className="w-full mb-4 py-2 bg-slate-900 text-white rounded-lg text-sm"
      >
        Push to Array
      </button>
      <div className="space-y-2">
        {items.map(item => (
          <div key={item.id} className="p-2 bg-slate-50 border rounded text-sm italic">{item.text}</div>
        ))}
      </div>
    </div>
  );
}