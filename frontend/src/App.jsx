import { useEffect, useState } from 'react';
import { useTaskStore } from './store/taskStore';
import VoiceInput from './components/voice/VoiceInput';
import KanbanBoard from './components/board/KanbanBoard';
import TaskFilters from './components/filters/TaskFilters';
import TaskForm from './components/task/TaskForm';
import ListView from './components/list/ListView';
import { Layout, Plus } from 'lucide-react';

export default function App() {
  const fetchTasks = useTaskStore((state) => state.fetchTasks);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [view, setView] = useState('kanban');

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
              <Layout className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Voice Task Tracker
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                onClick={() => setView('kanban')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  view === 'kanban'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Board
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  view === 'list'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                List
              </button>
            </div>
            
            <button
              onClick={() => setShowTaskForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium text-sm shadow-sm hover:shadow-md"
            >
              <Plus size={18} />
              New Task
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="mb-8">
          <TaskFilters />
        </div>

        <div className="animate-fade-in">
          {view === 'kanban' ? <KanbanBoard /> : <ListView />}
        </div>

        {showTaskForm && <TaskForm onClose={() => setShowTaskForm(false)} />}
        
        <VoiceInput onTaskCreated={() => fetchTasks()} />
      </main>
    </div>
  );
}