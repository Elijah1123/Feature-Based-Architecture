import { useHashMap } from "./useHashMap";

function Directory() {
  // Destructure the values from your custom hook
  const { map, keys, put } = useHashMap();

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-lg font-bold mb-4">Hash Map Directory</h2>
      
      <div className="space-y-2">
        {/* FIXED: Added parentheses (k) and the arrow => 
           ADDED: keys?. check to prevent 'undefined' crashes
        */}
        {keys?.map((k) => (
          <div 
            key={k} 
            className="flex justify-between p-2 bg-indigo-50 border border-indigo-100 rounded text-xs"
          >
            <span className="font-bold text-indigo-900">{k}</span> 
            <span className="text-slate-600">{map[k]}</span>
          </div>
        ))}

        {/* Show a placeholder if the map is empty */}
        {keys?.length === 0 && (
          <p className="text-xs text-slate-400 text-center py-2">No entries in hash map</p>
        )}
      </div>

      <button 
        onClick={() => put(`ID-${Math.floor(Math.random() * 1000)}`, "New User")} 
        className="mt-4 w-full py-1.5 border border-indigo-400 text-indigo-600 rounded text-sm font-medium hover:bg-indigo-50 transition-colors"
      >
        Add Key/Value
      </button>
    </div>
  );
}

export default Directory;