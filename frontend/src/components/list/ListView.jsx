import { useTaskStore } from '../../store/taskStore';
import TaskCard from '../task/TaskCard';

export default function ListView() {
  const tasks = useTaskStore((state) => state.tasks);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-4">All Tasks</h2>
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No tasks found</p>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}