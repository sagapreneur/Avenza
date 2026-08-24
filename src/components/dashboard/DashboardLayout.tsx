import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Building,
  Users,
  Calendar,
  BarChart3,
  MessageSquare,
  Settings,
  ArrowLeft,
  Bell,
  Search,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface DashboardLayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  currentPath,
  onNavigate,
  children
}) => {
  const { currentAgent, appointments, leads, messages } = useApp();

  const unreadMessagesCount = messages.filter(m => m.unread).length;
  const newLeadsCount = leads.filter(l => l.status === 'New Lead').length;
  const upcomingVisitsCount = appointments.filter(a => a.status === 'Upcoming').length;

  const navItems = [
    { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Properties', path: '/dashboard/properties', icon: Building, badge: 12 },
    { label: 'Leads & CRM', path: '/dashboard/leads', icon: Users, badge: newLeadsCount },
    { label: 'Appointments', path: '/dashboard/appointments', icon: Calendar, badge: upcomingVisitsCount },
    { label: 'Analytics', path: '/dashboard/analytics', icon: BarChart3 },
    { label: 'Messages', path: '/dashboard/messages', icon: MessageSquare, badge: unreadMessagesCount },
    { label: 'Settings', path: '/dashboard/settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-[#F0EDE6] text-[#1D1E21] flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#141517] text-[#FAF9F5] flex-shrink-0 flex flex-col justify-between border-r border-[#25272B] hidden md:flex">
        <div>
          {/* Top Brand */}
          <div className="p-5 border-b border-[#25272B] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-[#FAF9F5] text-[#141517] flex items-center justify-center font-serif text-sm font-bold">
                A
              </div>
              <div>
                <span className="font-serif text-lg tracking-[0.2em] font-semibold block leading-none">
                  AVENZA
                </span>
                <span className="text-[9px] tracking-widest text-[#B79D7D] uppercase">
                  Advisor CRM Console
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-3 space-y-1">
            <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-[#71737D]">
              Operations
            </div>
            {navItems.map((item) => {
              const active = currentPath === item.path;
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => onNavigate(item.path)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium tracking-wide transition-all ${
                    active
                      ? 'bg-[#2C2D30] text-white font-semibold shadow-sm border border-[#3E4148]'
                      : 'text-[#9B9DA8] hover:text-white hover:bg-[#1E2024]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${active ? 'text-[#B79D7D]' : 'text-[#71737D]'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      active ? 'bg-[#B79D7D] text-[#141517]' : 'bg-[#2A2C30] text-[#B79D7D]'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Profile & Return to Public Site */}
        <div className="p-4 border-t border-[#25272B] space-y-3">
          <button
            onClick={() => onNavigate('/')}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-[#1E2024] hover:bg-[#2A2C30] text-xs text-[#A8ABB7] hover:text-white border border-[#2F3136] transition-colors"
          >
            <div className="flex items-center gap-2">
              <ArrowLeft className="w-3.5 h-3.5 text-[#B79D7D]" />
              <span>Exit to Public Portal</span>
            </div>
            <ExternalLink className="w-3 h-3 text-[#71737D]" />
          </button>

          <div className="flex items-center gap-3 pt-2">
            <img
              src={currentAgent.avatar}
              alt={currentAgent.name}
              className="w-9 h-9 rounded-full object-cover border border-[#3E4148]"
            />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-white truncate">{currentAgent.name}</div>
              <div className="text-[10px] text-[#B79D7D] truncate">Senior Director (Logged In)</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Operational Bar */}
        <header className="bg-white border-b border-[#E0DDD2] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Mobile Back / Nav Switcher */}
            <button
              onClick={() => onNavigate('/')}
              className="md:hidden p-2 rounded-lg bg-[#F4F2EB] text-[#18191B]"
              title="Return to Public Site"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div className="relative max-w-xs sm:max-w-sm w-full hidden sm:block">
              <Search className="w-4 h-4 text-[#71737D] absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search leads, properties, appointments..."
                className="w-full bg-[#FAF9F5] border border-[#E0DDD2] rounded-lg pl-9 pr-4 py-1.5 text-xs text-[#18191B] focus:outline-none focus:border-[#18191B]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile horizontal quick navigation pills */}
            <div className="flex md:hidden items-center gap-1 overflow-x-auto max-w-[200px] py-1">
              {navItems.slice(0, 4).map((item) => (
                <button
                  key={item.path}
                  onClick={() => onNavigate(item.path)}
                  className={`text-[10px] uppercase font-bold px-2 py-1 rounded whitespace-nowrap ${
                    currentPath === item.path ? 'bg-[#141517] text-white' : 'bg-[#F4F2EB] text-[#5B5D68]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EBF1ED] text-[#203126] border border-[#2C4334]/20 rounded-md text-[11px] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2C4334]" />
                <span>Live CRM Sync</span>
              </span>

              <button
                onClick={() => alert('All notifications are up to date.')}
                className="p-2 rounded-lg bg-[#FAF9F5] hover:bg-[#F4F2EB] text-[#4B4D54] border border-[#E0DDD2] relative"
                aria-label="View notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#9C7E5A] rounded-full" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};
