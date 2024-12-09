import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format } from 'date-fns';
import { AlertCircle, Calendar, User } from 'lucide-react';
import type { Task } from '@/types';

interface AdminKanbanCardProps {
  task: Task;
}

export function AdminKanbanCard({ task }: AdminKanbanCardProps) {
  if (!task) return null;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priorityColors = {
    low: 'bg-green-500/10 text-green-500',
    medium: 'bg-yellow-500/10 text-yellow-500',
    high: 'bg-red-500/10 text-red-500',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-card rounded-xl border border-border p-4 cursor-pointer hover:border-accent transition-colors"
      {...attributes}
      {...listeners}
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h4 className="font-medium line-clamp-2">{task.title}</h4>
        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
        {task.description}
      </p>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4" />
          <span>Developer {task.assignee_id.replace('dev', '')}</span>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>{format(new Date(task.due_date), 'MMM d')}</span>
        </div>
      </div>
    </div>
  );
}