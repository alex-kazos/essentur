import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { DemoKanban } from '@/components/demo/DemoKanban';
import { AdminChat } from '@/components/admin/chat/AdminChat';
import { DemoProgressBar } from '@/components/demo/DemoProgressBar';

export function Example() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl"
              onClick={() => window.location.href = '/'}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-xl font-bold">Instagram Clone Project</h1>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="rounded-xl"
          >
            <MessageSquare className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
            <p className="text-muted-foreground">
              Track the development progress of a full-featured Instagram clone. This example demonstrates our project management approach and development process.
            </p>
          </motion.div>

          <DemoProgressBar />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`transition-all ${isChatOpen ? 'mr-80' : ''}`}
          >
            <DemoKanban />
          </motion.div>
        </div>
      </main>

      {isChatOpen && (
        <AdminChat 
          className="fixed right-0 top-16 bottom-0 w-80 border-l border-border bg-card"
        />
      )}
    </div>
  );
}