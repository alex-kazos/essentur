import { useState } from 'react';
import type { Message } from '@/types';

const initialMessages: Message[] = [
  {
    id: '1',
    content: 'Welcome! How can I help you today?',
    sender_id: 'system',
    created_at: new Date().toISOString(),
    read_by: []
  }
];

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);

  const sendMessage = async (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      sender_id: 'guest',
      created_at: new Date().toISOString(),
      read_by: []
    };

    setMessages((prev) => [...prev, newMessage]);
  };

  return { messages, sendMessage };
}