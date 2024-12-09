import { MessageSquare, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';

interface DashboardHeaderProps {
  onToggleChat: () => void;
}

export function DashboardHeader({ onToggleChat }: DashboardHeaderProps) {
  const { signOut } = useAuth();

  return (
    <header className="h-16 border-b border-border bg-card">
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <h1 className="text-xl font-bold">Product Dashboard</h1>
        
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleChat}
            className="rounded-xl"
          >
            <MessageSquare className="h-5 w-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={signOut}
            className="rounded-xl"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}