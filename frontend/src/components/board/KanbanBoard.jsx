import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useTaskStore } from '../../store/taskStore';
import KanbanColumn from './KanbanColumn';
import { TASK_STATUSES } from '../../utils/constants';

export default function KanbanBoard() {
  const tasks = useTaskStore((state) => state.tasks);
  const updateTask = useTaskStore((state) => state.updateTask);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const taskId = result.draggableId;
    const newStatus = result.destination.droppableId;

    updateTask(taskId, { status: newStatus });
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full items-start">
        {TASK_STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={tasks.filter((task) => task.status === status)}
          />
        ))}
      </div>
    </DragDropContext>
  );
}