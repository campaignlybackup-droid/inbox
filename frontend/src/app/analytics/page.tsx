'use client';

import Sidebar from '@/components/Sidebar';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Activity, Users, MessageSquare, Zap } from 'lucide-react';

const data = [
  { name: 'Mon', conversations: 4000, humanTakeover: 2400 },
  { name: 'Tue', conversations: 3000, humanTakeover: 1398 },
  { name: 'Wed', conversations: 2000, humanTakeover: 9800 },
  { name: 'Thu', conversations: 2780, humanTakeover: 3908 },
  { name: 'Fri', conversations: 1890, humanTakeover: 4800 },
  { name: 'Sat', conversations: 2390, humanTakeover: 3800 },
  { name: 'Sun', conversations: 3490, humanTakeover: 4300 },
];

const StatCard = ({ title, value, change, trend, icon: Icon }: any) => (
  <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center">
        <Icon size={20} className="text-zinc-400" />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
        {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {change}%
      </div>
    </div>
    <h3 className="text-zinc-400 text-sm font-medium mb-1">{title}</h3>
    <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
  </div>
);

export default function Analytics() {
  return (
    <div className="flex h-screen bg-black text-white font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <h1 className="text-2xl font-bold mb-8 tracking-tight">Analytics Dashboard</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Conversations" value="12,842" change="14.5" trend="up" icon={MessageSquare} />
            <StatCard title="AI Resolution Rate" value="84%" change="2.1" trend="up" icon={Zap} />
            <StatCard title="Human Takeovers" value="2,134" change="4.3" trend="down" icon={Users} />
            <StatCard title="Avg. Response Time" value="2m 14s" change="1.2" trend="up" icon={Activity} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-6">Conversation Volume</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorConversations" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis dataKey="name" stroke="#52525b" tick={{fill: '#a1a1aa'}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#52525b" tick={{fill: '#a1a1aa'}} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                      itemStyle={{ color: '#e4e4e7' }}
                    />
                    <Area type="monotone" dataKey="conversations" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorConversations)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-6">AI vs Human Workload</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis dataKey="name" stroke="#52525b" tick={{fill: '#a1a1aa'}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#52525b" tick={{fill: '#a1a1aa'}} axisLine={false} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                      itemStyle={{ color: '#e4e4e7' }}
                      cursor={{fill: '#27272a'}}
                    />
                    <Bar dataKey="conversations" name="AI Handled" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="humanTakeover" name="Human Takeover" fill="#e11d48" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
