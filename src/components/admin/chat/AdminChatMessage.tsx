import { format } from 'date-fns';
import type { Message } from '@/types';

interface AdminChatMessageProps {
  message: Message;
  isOwn: boolean;
}

export function AdminChatMessage({ message, isOwn }: AdminChatMessageProps) {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
          isOwn
            ? 'bg-accent text-accent-foreground'
            : 'bg-card'
        }`}
      >
        <p className="text-sm">{message.content}</p>
        <span className="text-xs text-muted-foreground">
          {format(new Date(message.created_at), 'HH:mm')}
        </span>
      </div>
    </div>
  );
}