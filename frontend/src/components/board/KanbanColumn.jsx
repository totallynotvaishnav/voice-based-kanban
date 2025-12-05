import { Droppable, Draggable } from '@hello-pangea/dnd';
import TaskCard from '../task/TaskCard';
import { STATUS_COLORS } from '../../utils/constants';

export default function KanbanColumn({ status, tasks }) {
  return (
    <div className="bg-slate-100/50 rounded-xl p-4 min-h-[500px] flex flex-col">
      <div className="flex items-center justify-between mb-4 px-1">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            status === 'To Do' ? 'bg-slate-400' : 
            status === 'In Progress' ? 'bg-blue-500' : 'bg-green-500'
          }`} />
          <h2 className="font-semibold text-slate-700 text-sm uppercase tracking-wide">{status}</h2>
        </div>
        <span className="bg-slate-200 text-slate-600 text-xs font-medium px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 space-y-3 transition-colors rounded-lg ${
              snapshot.isDraggingOver ? 'bg-slate-100/80 ring-2 ring-blue-500/20' : ''
            }`}
          >
            {tasks.map((task, index) => (
              <Draggable key={task.id} draggableId={task.id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`transition-transform ${snapshot.isDragging ? 'opacity-50 rotate-2 scale-105' : ''}`}
                    style={provided.draggableProps.style}
                  >
                    <TaskCard task={task} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}