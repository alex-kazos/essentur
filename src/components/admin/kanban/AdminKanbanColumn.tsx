import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { AdminKanbanCard } from './AdminKanbanCard';
import { Button } from '@/components/ui/Button';
import { Plus, X } from 'lucide-react';
import type { Task } from '@/types';

interface AdminKanbanColumnProps {
  id: string;
  title: string;
  tasks: Task[];
  onAddTask?: (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
}

export function AdminKanbanColumn({ id, title, tasks, onAddTask }: AdminKanbanColumnProps) {
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium' as const,
    due_date: new Date().toISOString().split('T')[0],
    assignee_id: 'dev1',
    status: id as Task['status']
  });

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleAddTask = async () => {
    if (onAddTask) {
      await onAddTask(newTask);
      
      setNewTask({
        title: '',
        description: '',
        priority: 'medium',
        due_date: new Date().toISOString().split('T')[0],
        assignee_id: 'dev1',
        status: id as Task['status']
      });
      setShowAddTask(false);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="w-80 shrink-0 bg-card rounded-2xl border border-border flex flex-col h-full"
      {...attributes}
      {...listeners}
    >
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{title}</h3>
          <span className="text-sm text-muted-foreground">{tasks.length}</span>
        </div>
      </div>

      <div className="p-4 space-y-4 flex-1 overflow-y-auto">
        {tasks.map((task) => (
          <AdminKanbanCard key={task.id} task={task} />
        ))}

        {showAddTask && onAddTask && (
          <div className="bg-background rounded-xl border border-border p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">New Task</h4>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAddTask(false)}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <input
              type="text"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="w-full px-3 py-2 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
            />

            <textarea
              placeholder="Description"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              className="w-full px-3 py-2 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent resize-none h-24"
            />

            <div className="flex gap-2">
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as Task['priority'] })}
                className="flex-1 px-3 py-2 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>

              <input
                type="date"
                value={newTask.due_date}
                onChange={(e) => setNewTask({ ...newTask, due_date: e.target.value })}
                className="flex-1 px-3 py-2 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            <Button
              onClick={handleAddTask}
              disabled={!newTask.title || !newTask.description}
              className="w-full"
            >
              Add Task
            </Button>
          </div>
        )}
      </div>

      {!showAddTask && onAddTask && (
        <div className="p-4 border-t border-border">
          <Button
            variant="ghost"
            className="w-full border border-dashed border-border hover:border-accent"
            onClick={() => setShowAddTask(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>
      )}
    </div>
  );
}