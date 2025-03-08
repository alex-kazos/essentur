import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Send, Paperclip } from 'lucide-react';
import { Button } from '../ui/Button';

interface Message {
  id: string;
  content: string;
  sender_id: string;
  created_at: string;
}

export function ChatPanel() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mockMessages: Message[] = [
      {
        id: '1',
        content: 'Welcome to the team chat!',
        sender_id: 'system',
        created_at: new Date(Date.now() - 86400000).toISOString() // 1 day ago
      },
      {
        id: '2',
        content: 'How is the project coming along?',
        sender_id: 'user2',
        created_at: new Date(Date.now() - 3600000).toISOString() // 1 hour ago
      },
      {
        id: '3',
        content: 'Making good progress! The dashboard is almost complete.',
        sender_id: user?.id || 'unknown',
        created_at: new Date(Date.now() - 1800000).toISOString() // 30 minutes ago
      }
    ];
    
    setMessages(mockMessages);
  }, [user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim() || !user) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender_id: user.id,
      created_at: new Date().toISOString()
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold">Team Chat</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.sender_id === user?.id ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                message.sender_id === user?.id
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-card'
              }`}
            >
              <p className="text-sm">{message.content}</p>
              <span className="text-xs text-muted-foreground">
                {new Date(message.created_at).toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0"
          >
            <Paperclip className="h-5 w-5" />
          </Button>
          
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="w-full px-4 py-2 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent"
          />
          
          <Button
            onClick={sendMessage}
            className="shrink-0"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}