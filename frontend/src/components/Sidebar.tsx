import Link from 'next/link';
import { Inbox, Users, BarChart, Settings, CreditCard, Code } from 'lucide-react';

export default function Sidebar() {
  const links = [
    { name: 'Inbox', href: '/', icon: Inbox },
    { name: 'Customers', href: '/customers', icon: Users },
    { name: 'Analytics', href: '/analytics', icon: BarChart },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen border-r bg-zinc-950 text-zinc-300 flex flex-col hidden md:flex">
      <div className="h-16 flex items-center px-6 border-b border-zinc-800">
        <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-500 to-purple-600 mr-3"></div>
        <span className="font-bold text-white text-lg tracking-tight">AI Inbox</span>
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.name} href={link.href} className="flex items-center space-x-3 px-3 py-2.5 rounded-lg hover:bg-zinc-900 transition-colors group">
              <Icon size={18} className="text-zinc-500 group-hover:text-zinc-300" />
              <span className="font-medium text-sm">{link.name}</span>
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-zinc-800">
        <div className="flex items-center space-x-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-white">
            JD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-white">John Doe</span>
            <span className="text-xs text-zinc-500">Acme Corp</span>
          </div>
        </div>
      </div>
    </div>
  );
}
