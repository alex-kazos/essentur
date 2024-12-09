import { Menu, MessageSquare, Bell, Settings, User } from 'lucide-react';
import { Button } from '../ui/Button';

interface AdminHeaderProps {
  onToggleChat: () => void;
  onToggleSidebar: () => void;
}

export function AdminHeader({ onToggleChat, onToggleSidebar }: AdminHeaderProps) {
  return (
    <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
      <div className="h-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleSidebar}
            className="rounded-xl"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Admin Dashboard</h1>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleChat}
            className="rounded-xl"
          >
            <MessageSquare className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-xl">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-xl">
            <Settings className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-xl">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}