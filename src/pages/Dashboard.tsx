import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomProjectsBoard } from '@/components/kanban/CustomProjectsBoard';
import { MVP30DACBoard } from '@/components/kanban/MVP30DACBoard';
import { ChatPanel } from '@/components/dashboard/ChatPanel';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import type { KanbanBoard } from '@/types/kanban';

const customProjectsBoard: KanbanBoard = {
  id: 'custom-projects',
  type: 'custom',
  title: 'Custom Projects & Integrations',
  description: 'Track and manage custom development projects and integrations',
  tasks: [],
};

const mvp30Board: KanbanBoard = {
  id: 'mvp30',
  type: 'mvp30',
  title: 'MVP in 30 Days',
  description: 'Transform your idea into a working product in 30 days',
  tasks: [],
  startDate: new Date().toISOString(),
  endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
};

export function Dashboard() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [activeBoard, setActiveBoard] = useState<'custom' | 'mvp30'>('custom');

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader onToggleChat={() => setIsChatOpen(!isChatOpen)} />
      
      <div className="pt-16 flex h-[calc(100vh-64px)]">
        <div className={`flex-1 flex flex-col transition-all ${isChatOpen ? 'mr-80' : ''}`}>
          {/* Board Selector */}
          <div className="border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex gap-4">
                <button
                  onClick={() => setActiveBoard('custom')}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeBoard === 'custom'
                      ? 'border-accent text-accent'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Custom Projects
                </button>
                <button
                  onClick={() => setActiveBoard('mvp30')}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeBoard === 'mvp30'
                      ? 'border-accent text-accent'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  MVP in 30 Days
                </button>
              </div>
            </div>
          </div>

          {/* Board Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {activeBoard === 'custom' ? (
                <motion.div
                  key="custom"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="h-full"
                >
                  <CustomProjectsBoard board={customProjectsBoard} />
                </motion.div>
              ) : (
                <motion.div
                  key="mvp30"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="h-full"
                >
                  <MVP30DACBoard board={mvp30Board} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        {isChatOpen && (
          <div className="fixed right-0 top-16 bottom-0 w-80 border-l border-border bg-card">
            <ChatPanel />
          </div>
        )}
      </div>
    </div>
  );
}