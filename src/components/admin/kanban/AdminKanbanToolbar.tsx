import { Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface AdminKanbanToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterPriority: string | null;
  onFilterChange: (priority: string | null) => void;
}

export function AdminKanbanToolbar({
  searchQuery,
  onSearchChange,
  filterPriority,
  onFilterChange,
}: AdminKanbanToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
        />
      </div>

      <div className="flex items-center gap-2">
        <select
          value={filterPriority || ''}
          onChange={(e) => onFilterChange(e.target.value || null)}
          className="px-4 py-2 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <Button variant="outline" size="icon" className="rounded-xl">
          <Filter className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}