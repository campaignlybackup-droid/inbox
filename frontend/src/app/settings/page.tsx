'use client';

import Sidebar from '@/components/Sidebar';
import { Save, Webhook, Palette, Globe, Clock, Shield } from 'lucide-react';

export default function Settings() {
  return (
    <div className="flex h-screen bg-black text-white font-sans overflow-hidden">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold tracking-tight">Workspace Settings</h1>
            <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors shadow-md">
              <Save size={16} />
              Save Changes
            </button>
          </div>
          
          <div className="space-y-8">
            {/* General Settings */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-900/50 flex items-center gap-3">
                <Globe className="text-zinc-400" size={20} />
                <h2 className="text-lg font-semibold">General</h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Workspace Name</label>
                    <input type="text" defaultValue="Acme Corp" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Custom Domain</label>
                    <input type="text" defaultValue="inbox.acmecorp.com" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Timezone</label>
                    <select className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow appearance-none">
                      <option>UTC (Coordinated Universal Time)</option>
                      <option>America/New_York (EST)</option>
                      <option>America/Los_Angeles (PST)</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>

            {/* Webhooks (n8n Integration) */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-900/50 flex items-center gap-3">
                <Webhook className="text-zinc-400" size={20} />
                <h2 className="text-lg font-semibold">n8n Webhooks</h2>
              </div>
              <div className="p-6 space-y-6">
                <p className="text-sm text-zinc-400">Configure these URLs in your n8n workflows to sync data bidirectionally.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Incoming Message URL (from Meta)</label>
                    <input type="text" placeholder="https://your-n8n.com/webhook/incoming" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow font-mono text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Status Change URL (Takeover/Resume AI)</label>
                    <input type="text" placeholder="https://your-n8n.com/webhook/status-change" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow font-mono text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Lead Update URL</label>
                    <input type="text" placeholder="https://your-n8n.com/webhook/lead-update" className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow font-mono text-sm" />
                  </div>
                </div>
              </div>
            </section>
            
            {/* Branding */}
            <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-zinc-800 bg-zinc-900/50 flex items-center gap-3">
                <Palette className="text-zinc-400" size={20} />
                <h2 className="text-lg font-semibold">Branding</h2>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Primary Color</label>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-600 border border-zinc-700 shadow-inner"></div>
                      <input type="text" defaultValue="#4f46e5" className="w-28 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-white text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
