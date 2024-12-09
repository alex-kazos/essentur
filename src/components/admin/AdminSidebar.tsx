import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  HelpCircle,
  FileText,
  BarChart
} from 'lucide-react';
import { Button } from '../ui/Button';

interface AdminSidebarProps {
  open: boolean;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '#' },
  { icon: Users, label: 'Team', href: '#' },
  { icon: FileText, label: 'Documents', href: '#' },
  { icon: BarChart, label: 'Analytics', href: '#' },
  { icon: Settings, label: 'Settings', href: '#' },
  { icon: HelpCircle, label: 'Help', href: '#' },
];

export function AdminSidebar({ open }: AdminSidebarProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 240, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          className="border-r border-border bg-card h-full"
        >
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className="w-full justify-start rounded-xl"
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.label}
              </Button>
            ))}
          </nav>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}