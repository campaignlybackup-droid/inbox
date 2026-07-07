'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { Search, Filter, Phone, Mail, Tag, Zap, Hand, Send, Paperclip } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Inbox() {
  const [activeTab, setActiveTab] = useState<'all' | 'ai' | 'human'>('all');
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);

  // Mock data for UI demonstration
  const conversations = [
    { id: 1, name: 'Alice Smith', lastMessage: 'I need help with my order', time: '10:42 AM', unread: 2, status: 'ai_active', source: 'WhatsApp' },
    { id: 2, name: 'Bob Johnson', lastMessage: 'Yes, that works.', time: '09:15 AM', unread: 0, status: 'human', source: 'Instagram' },
    { id: 3, name: 'Charlie Davis', lastMessage: 'Thanks!', time: 'Yesterday', unread: 0, status: 'resolved', source: 'Website' },
  ];

  const messages = [
    { id: 1, sender: 'customer', content: 'Hi, I need help with order #12345', time: '10:40 AM' },
    { id: 2, sender: 'ai', content: 'Hello! I can help you with that. Can you confirm your email address?', time: '10:41 AM' },
    { id: 3, sender: 'customer', content: 'alice@example.com', time: '10:42 AM' },
    { id: 4, sender: 'ai', content: 'Thank you. I see your order is currently being processed. Would you like to expedite shipping?', time: '10:42 AM' },
  ];

  return (
    <div className="flex h-screen bg-black text-white font-sans overflow-hidden">
      <Sidebar />
      
      {/* Middle Pane: Conversation List */}
      <div className="w-80 border-r border-zinc-800 bg-zinc-950 flex flex-col">
        <div className="p-4 border-b border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Messages</h2>
            <button className="text-zinc-400 hover:text-white transition-colors">
              <Filter size={18} />
            </button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-shadow"
            />
          </div>
        </div>
        
        <div className="flex border-b border-zinc-800 text-sm">
          {['all', 'ai', 'human'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex-1 py-3 text-center capitalize font-medium transition-colors ${activeTab === tab ? 'text-indigo-400 border-b-2 border-indigo-500' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              {tab === 'ai' ? 'AI Active' : tab}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map(conv => (
            <div 
              key={conv.id}
              onClick={() => setSelectedConversation(conv.id)}
              className={`p-4 border-b border-zinc-800/50 cursor-pointer transition-colors ${selectedConversation === conv.id ? 'bg-zinc-900' : 'hover:bg-zinc-900/50'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-medium text-sm text-zinc-200">{conv.name}</span>
                <span className="text-xs text-zinc-500">{conv.time}</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-zinc-400 truncate pr-4">{conv.lastMessage}</p>
                {conv.unread > 0 && (
                  <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {conv.unread}
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${conv.status === 'ai_active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                  {conv.status === 'ai_active' ? 'AI ACTIVE' : 'HUMAN'}
                </span>
                <span className="text-[10px] text-zinc-500">{conv.source}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-black">
        {selectedConversation ? (
          <>
            <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-950/50 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <h3 className="font-medium">Alice Smith</h3>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-rose-900/20">
                  <Hand size={16} />
                  Take Over
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-6">
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={msg.id} 
                  className={`flex ${msg.sender === 'customer' ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`max-w-[70%] ${msg.sender === 'customer' ? 'bg-zinc-900 border border-zinc-800 rounded-tr-2xl rounded-br-2xl rounded-bl-2xl' : 'bg-indigo-600 text-white rounded-tl-2xl rounded-bl-2xl rounded-br-2xl'} p-4 shadow-sm`}>
                    {msg.sender === 'ai' && (
                      <div className="flex items-center gap-1.5 mb-1 text-[10px] font-bold text-indigo-200 uppercase tracking-wider">
                        <Zap size={12} />
                        AI Agent
                      </div>
                    )}
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                    <span className={`text-[10px] mt-2 block ${msg.sender === 'customer' ? 'text-zinc-500' : 'text-indigo-200'}`}>
                      {msg.time}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-4 border-t border-zinc-800 bg-zinc-950">
              <div className="flex items-end gap-2 bg-zinc-900 border border-zinc-800 rounded-xl p-2 focus-within:ring-1 focus-within:ring-indigo-500 transition-shadow">
                <button className="p-2 text-zinc-400 hover:text-white transition-colors">
                  <Paperclip size={20} />
                </button>
                <textarea 
                  rows={1}
                  placeholder="Type a message... (Will pause AI)" 
                  className="flex-1 bg-transparent border-none focus:outline-none resize-none py-2 text-sm text-white placeholder-zinc-500 max-h-32"
                />
                <button className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-md">
                  <Send size={18} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-zinc-500">
            Select a conversation to start
          </div>
        )}
      </div>

      {/* Right Pane: Customer Profile */}
      {selectedConversation && (
        <div className="w-80 border-l border-zinc-800 bg-zinc-950 flex flex-col hidden lg:flex">
          <div className="p-6 border-b border-zinc-800 text-center">
            <div className="w-20 h-20 mx-auto rounded-full bg-zinc-800 flex items-center justify-center text-2xl font-bold mb-4">
              AS
            </div>
            <h3 className="font-semibold text-lg">Alice Smith</h3>
            <p className="text-sm text-zinc-500">United States</p>
            
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Lead Score: 85
              </span>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-6">
            <div>
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Contact Details</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={16} className="text-zinc-400" />
                  <span className="text-zinc-300">+1 (555) 019-2834</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={16} className="text-zinc-400" />
                  <span className="text-zinc-300">alice@example.com</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Labels</h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-md text-xs font-medium">Hot Lead</span>
                <span className="px-2.5 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-md text-xs font-medium">Follow Up</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3 flex items-center justify-between">
                Internal Notes
                <button className="text-indigo-400 hover:text-indigo-300 text-xs normal-case font-medium">Add</button>
              </h4>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                <p className="text-sm text-zinc-300">Customer is interested in the enterprise plan. Make sure to highlight API features.</p>
                <span className="text-[10px] text-zinc-500 mt-2 block">- John Doe (2 days ago)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
