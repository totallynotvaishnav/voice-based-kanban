import { useState } from 'react';
import { Calendar, Edit2, Trash2, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { useTaskStore } from '../../store/taskStore';
import TaskModal from './TaskModal';

const PRIORITY_STYLES = {
  Low: 'bg-slate-100 text-slate-600',
  Medium: 'bg-blue-50 text-blue-600',
  High: 'bg-orange-50 text-orange-600',
  Urgent: 'bg-red-50 text-red-600',
};

export default function TaskCard({ task }) {
  const [showModal, setShowModal] = useState(false);
  const deleteTask = useTaskStore((state) => state.deleteTask);

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(task.id);
    }
  };

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        className="group bg-white border border-slate-200 rounded-lg p-4 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-pointer relative"
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-slate-900 leading-tight">{task.title}</h3>
          
          {/* Actions - visible on hover */}
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity absolute top-3 right-3 bg-white pl-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowModal(true);
              }}
              className="text-slate-400 hover:text-blue-500 p-1.5 rounded-md hover:bg-slate-50 transition-colors"
            >
              <Edit2 size={14} />
            </button>
            <button
              onClick={handleDelete}
              className="text-slate-400 hover:text-red-500 p-1.5 rounded-md hover:bg-slate-50 transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>

        {task.description && (
          <p className="text-sm text-slate-500 mb-4 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className={`text-[10px] font-semibold px-2 py-1 rounded-md uppercase tracking-wide ${PRIORITY_STYLES[task.priority]}`}>
            {task.priority}
          </span>

          {task.dueDate && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
              <Clock size={12} />
              {format(new Date(task.dueDate), 'MMM d')}
            </div>
          )}
        </div>
      </div>

      {showModal && <TaskModal task={task} onClose={() => setShowModal(false)} />}
    </>
  );
}