import { X, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function AdminChatHeader() {
  return (
    <div className="p-4 border-b border-border flex items-center justify-between">
      <h2 className="font-semibold">Team Chat</h2>
      
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-xl">
          <MoreVertical className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}