import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { ChatPanel } from '@/components/dashboard/ChatPanel';

export function CustomProjectsPage() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <h1 className="text-xl font-bold">Custom Projects & Integrations</h1>

          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="p-2 hover:bg-accent/10 rounded-xl transition-colors"
          >
            <MessageSquare className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <p className="text-muted-foreground">
              Track and manage your custom development projects and integrations here.
              Coming soon with Slack integration.
            </p>
          </motion.div>
        </div>
      </main>

      {isChatOpen && (
        <div className="fixed right-0 top-16 bottom-0 w-80 border-l border-border bg-card">
          <ChatPanel />
        </div>
      )}
    </div>
  );
}