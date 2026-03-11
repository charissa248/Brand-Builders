import React from 'react';
import { 
  LayoutDashboard, 
  Megaphone, 
  Users, 
  TrendingUp, 
  MessageSquare,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isOpen, setIsOpen] = React.useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
    { id: 'pitches', label: 'Sales Pitches', icon: MessageSquare },
    { id: 'leads', label: 'Lead Scoring', icon: Users },
    { id: 'market', label: 'Market Analysis', icon: TrendingUp },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <motion.aside
        initial={false}
        animate={{ width: isOpen ? 260 : 80 }}
        className={cn(
          "fixed left-0 top-0 h-screen bg-white border-r border-slate-200 z-40 transition-all duration-300",
          !isOpen && "items-center"
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
            M
          </div>
          {isOpen && (
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">
              MarketMind
            </span>
          )}
        </div>

        <nav className="mt-6 px-3 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                activeTab === item.id 
                  ? "bg-indigo-50 text-indigo-600" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon size={20} className={cn(
                activeTab === item.id ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-900"
              )} />
              {isOpen && <span className="font-medium">{item.label}</span>}
              {activeTab === item.id && isOpen && (
                <motion.div 
                  layoutId="activeTab"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-600"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 w-full px-3">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all">
            <Settings size={20} />
            {isOpen && <span className="font-medium">Settings</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
