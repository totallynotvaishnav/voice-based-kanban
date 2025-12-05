import { useTaskStore } from '../../store/taskStore';
import { Search, Filter } from 'lucide-react';

export default function TaskFilters() {
  const filters = useTaskStore((state) => state.filters);
  const setFilters = useTaskStore((state) => state.setFilters);

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center">
      {/* Search */}
      <div className="relative flex-1 w-full md:w-auto">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          placeholder="Search tasks..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-full text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:outline-none transition-all shadow-sm hover:border-slate-300"
        />
      </div>

      {/* Filters Group */}
      <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
        <div className="flex items-center gap-2 px-3 py-2.5 bg-white border border-slate-200 rounded-full shadow-sm min-w-fit">
          <Filter size={16} className="text-slate-400" />
          <span className="text-sm font-medium text-slate-600 border-r border-slate-200 pr-2 mr-1">Status</span>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="bg-transparent border-none text-sm font-medium text-slate-800 focus:ring-0 cursor-pointer pr-8"
          >
            <option value="">All</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>

        <div className="flex items-center gap-2 px-3 py-2.5 bg-white border border-slate-200 rounded-full shadow-sm min-w-fit">
          <Filter size={16} className="text-slate-400" />
          <span className="text-sm font-medium text-slate-600 border-r border-slate-200 pr-2 mr-1">Priority</span>
          <select
            value={filters.priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
            className="bg-transparent border-none text-sm font-medium text-slate-800 focus:ring-0 cursor-pointer pr-8"
          >
            <option value="">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>
      </div>
    </div>
  );
}