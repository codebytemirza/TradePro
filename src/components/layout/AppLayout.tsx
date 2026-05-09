import { NavLink, Outlet } from 'react-router-dom';
import { Target, BarChart2, MessageSquare, BookOpen, LayoutDashboard } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function AppLayout() {
  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/chart', icon: BarChart2, label: 'Chart' },
    { to: '/analysis', icon: Target, label: 'Analysis' },
    { to: '/chat', icon: MessageSquare, label: 'Chat' },
    { to: '/api-guide', icon: BookOpen, label: 'API Guide' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#0b0e11] text-[#eaecef] overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-16 md:w-64 flex-shrink-0 flex flex-col border-r border-[#2b3139] bg-[#181a20] z-10 transition-all">
        <div className="h-14 flex items-center justify-center md:justify-start md:px-6 border-b border-[#2b3139]">
          <div className="w-8 h-8 md:mr-3 bg-[#f0b90b] rounded flex items-center justify-center text-[#0b0e11] font-bold text-lg leading-none">T</div>
          <div className="font-bold text-xl text-[#eaecef] tracking-tight hidden md:block">TradePro</div>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 flex flex-col gap-2 px-2 md:px-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center justify-center md:justify-start gap-4 px-3 py-3 rounded-md text-sm font-medium transition-colors',
                  isActive
                    ? 'text-[#f0b90b] bg-[#2b3139]/40'
                    : 'text-[#848e9c] hover:text-white hover:bg-[#2b3139]/20'
                )
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="hidden md:inline">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0b0e11]">
        <div className="flex-1 overflow-auto bg-[#0b0e11]">
            <Outlet />
        </div>
      </main>
    </div>
  );
}
