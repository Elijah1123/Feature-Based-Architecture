import React from "react"

import TodoApp from './features/todo/TodoApp';
import UndoManager from './features/history/undoManager';
import FileTree from "./features/explorer/FileTree";
import NotificationQueue from './features/notifications/NotificationQueue';
import Directory from "./features/directory/Directory";


function App() {

  return (
   <div className="min-h-screen bg-slate-100 p-8 font-sans text-slate-900">
    <header className="max-w-6xl mx-auto mb-10 border-b border-slate-200 pb-6">
      <h1 className="text-3xl font-black tracking-tighter">MZALENDO-CORE LAB</h1>
      <p className="text-slate-500">React Data Structures Engineering v1.0</p>

    </header>
    <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <TodoApp />
      <UndoManager />
      <NotificationQueue />
      <FileTree />
      <Directory />
    </main>
    </div>
  );
}

export default App
