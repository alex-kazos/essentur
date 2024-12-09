import { useState } from 'react';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminKanban } from '@/components/admin/kanban/AdminKanban';
import { AdminChat } from '@/components/admin/chat/AdminChat';

export function AdminDashboard() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader 
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />
      
      <div className="flex h-[calc(100vh-64px)]">
        <AdminSidebar open={sidebarOpen} />
        
        <main className={`flex-1 transition-all ${isChatOpen ? 'mr-80' : ''}`}>
          <AdminKanban />
        </main>
        
        {isChatOpen && (
          <AdminChat 
            className="fixed right-0 top-16 bottom-0 w-80 border-l border-border bg-card"
          />
        )}
      </div>
    </div>
  );
}