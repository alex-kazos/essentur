import { useState } from 'react';
import { DndContext, DragOverlay, closestCorners, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { AdminKanbanColumn } from '../admin/kanban/AdminKanbanColumn';
import { AdminKanbanCard } from '../admin/kanban/AdminKanbanCard';
import { AdminKanbanToolbar } from '../admin/kanban/AdminKanbanToolbar';
import { useKanbanTasks } from '@/hooks/useKanbanTasks';
import type { Task } from '@/types';

const columns = [
  { id: 'backlog', title: 'Backlog' },
  { id: 'in_progress', title: 'In Progress' },
  { id: 'review', title: 'Review' },
  { id: 'done', title: 'Done' },
] as const;

export function DemoKanban() {
  const { tasks, addTask, moveTask } = useKanbanTasks();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = !filterPriority || task.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  const handleDragStart = (event: { active: { id: string } }) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event: { active: { id: string }; over: { id: string } | null }) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const activeTask = tasks.find((t) => t.id === active.id);
      if (activeTask) {
        moveTask(activeTask, over.id as Task['status']);
      }
    }

    setActiveId(null);
  };

  return (
    <div className="h-full overflow-x-auto">
      <AdminKanbanToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterPriority={filterPriority}
        onFilterChange={setFilterPriority}
      />

      <div className="mt-4 overflow-x-auto">
        <div className="flex gap-4 min-w-max">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            {columns.map((column) => (
              <AdminKanbanColumn
                key={column.id}
                id={column.id}
                title={column.title}
                tasks={filteredTasks.filter((task) => task.status === column.id)}
                onAddTask={column.id === 'backlog' ? addTask : undefined}
              />
            ))}

            <DragOverlay>
              {activeId ? (
                <AdminKanbanCard
                  task={tasks.find((task) => task.id === activeId) as Task}
                />
              ) : null}
            </DragOverlay>
          </DndContext>
        </div>
      </div>
    </div>
  );
}