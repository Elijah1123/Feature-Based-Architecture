import React from 'react';

/**
 * TodoItem Component
 * Represents a single node in our Linear Array data structure.
 */
export default function TodoItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl shadow-sm transition-all hover:shadow-md group">
      <div className="flex items-center gap-3">
        {/* Checkbox to trigger the 'Update' operation in the array */}
        <input 
          type="checkbox" 
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
        />
        
        <span className={`text-sm font-medium transition-all ${
          task.completed ? 'line-through text-slate-400' : 'text-slate-700'
        }`}>
          {task.text}
        </span>
      </div>

      {/* Delete button to trigger the 'Filter' operation in the array */}
      <button 
        onClick={() => onDelete(task.id)}
        className="text-slate-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 px-2"
        aria-label="Delete task"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}