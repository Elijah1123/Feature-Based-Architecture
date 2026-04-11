import { useHistory } from './useHistory';

export default function UndoManager() {
  const { current, push, undo, canUndo } = useHistory("Base State");
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold mb-4">Stacks (LIFO)</h2>
      <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 rounded mb-4 font-mono">{current}</div>
      <div className="grid grid-cols-2 gap-2">
        <button onClick={() => push(`State ${Math.floor(Math.random()*100)}`)} className="bg-slate-800 text-white py-2 rounded">Push</button>
        <button onClick={undo} disabled={!canUndo} className="border py-2 rounded disabled:opacity-20">Pop/Undo</button>
      </div>
    </div>
  );
}