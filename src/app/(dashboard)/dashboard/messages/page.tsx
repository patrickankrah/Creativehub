'use client';

import { useState } from 'react';
import { Search, Send, Paperclip, MoreVertical, Phone, Video, ArrowLeft } from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';

interface Conversation {
  id: string;
  user: { name: string; avatar?: string; online: boolean };
  lastMessage: string;
  time: string;
  unread: number;
}

export default function DashboardMessagesPage() {
  const [selected, setSelected] = useState<string | null>('1');
  const [message, setMessage] = useState('');
  const [showList, setShowList] = useState(true);

  const conversations: Conversation[] = [
    { id: '1', user: { name: 'Kwame Asante', online: true }, lastMessage: 'Can you send me the revised mockups?', time: '2m ago', unread: 2 },
    { id: '2', user: { name: 'Ama Serwaa', online: true }, lastMessage: 'I love the color palette!', time: '15m ago', unread: 0 },
    { id: '3', user: { name: 'Kofi Mensah', online: false }, lastMessage: 'When will my order be ready?', time: '1h ago', unread: 1 },
    { id: '4', user: { name: 'Abena Osei', online: false }, lastMessage: 'Thanks for the quick turnaround', time: '3h ago', unread: 0 },
    { id: '5', user: { name: 'Yaw Boateng', online: true }, lastMessage: 'Is the logo available in SVG?', time: '5h ago', unread: 0 },
  ];

  const messages = [
    { id: '1', sender: 'them', text: 'Hi! I saw your portfolio and I am really impressed.', time: '10:30 AM' },
    { id: '2', sender: 'them', text: 'Can you do a brand identity package for my startup?', time: '10:31 AM' },
    { id: '3', sender: 'me', text: 'Thank you so much! I would love to help with that. What kind of startup is it?', time: '10:35 AM' },
    { id: '4', sender: 'them', text: 'It is a fintech company focused on mobile payments in West Africa.', time: '10:38 AM' },
    { id: '5', sender: 'me', text: 'That sounds exciting! I have experience with fintech branding. Let me put together a proposal for you.', time: '10:40 AM' },
    { id: '6', sender: 'them', text: 'Can you send me the revised mockups?', time: '10:45 AM' },
  ];

  const activeConvo = conversations.find((c) => c.id === selected);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessage('');
  };

  return (
    <div className="h-[calc(100vh-8rem)]">
      <h1 className="text-2xl font-display font-bold text-stone-900 dark:text-white mb-4">Messages</h1>

      <div className="card h-[calc(100%-3rem)] flex overflow-hidden">
        {/* Conversation list */}
        <div className={cn(
          'w-full md:w-80 border-r border-stone-200 dark:border-stone-700 flex flex-col',
          selected && !showList ? 'hidden md:flex' : 'flex'
        )}>
          <div className="p-3 border-b border-stone-200 dark:border-stone-700">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
              <input type="text" placeholder="Search messages..." className="input-field pl-9 text-sm py-2" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((convo) => (
              <button
                key={convo.id}
                onClick={() => { setSelected(convo.id); setShowList(false); }}
                className={cn(
                  'w-full flex items-center gap-3 p-3 hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors text-left',
                  selected === convo.id && 'bg-brand-50/50 dark:bg-brand-500/5'
                )}
              >
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-semibold text-sm">
                    {convo.user.name[0]}
                  </div>
                  {convo.user.online && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-stone-900" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm truncate">{convo.user.name}</span>
                    <span className="text-[10px] text-stone-400 flex-shrink-0">{convo.time}</span>
                  </div>
                  <p className="text-xs text-stone-500 truncate">{convo.lastMessage}</p>
                </div>
                {convo.unread > 0 && (
                  <span className="w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                    {convo.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className={cn(
          'flex-1 flex flex-col',
          !selected || showList ? 'hidden md:flex' : 'flex'
        )}>
          {activeConvo ? (
            <>
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-stone-200 dark:border-stone-700">
                <div className="flex items-center gap-3">
                  <button onClick={() => setShowList(true)} className="md:hidden p-1">
                    <ArrowLeft size={20} />
                  </button>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-semibold text-xs">
                    {activeConvo.user.name[0]}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{activeConvo.user.name}</div>
                    <div className="text-[10px] text-green-500">{activeConvo.user.online ? 'Online' : 'Offline'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
                    <Phone size={16} className="text-stone-500" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
                    <Video size={16} className="text-stone-500" />
                  </button>
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
                    <MoreVertical size={16} className="text-stone-500" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg) => (
                  <div key={msg.id} className={cn('flex', msg.sender === 'me' ? 'justify-end' : 'justify-start')}>
                    <div className={cn(
                      'max-w-[75%] px-4 py-2.5 rounded-2xl text-sm',
                      msg.sender === 'me'
                        ? 'bg-brand-500 text-white rounded-br-md'
                        : 'bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white rounded-bl-md'
                    )}>
                      <p>{msg.text}</p>
                      <p className={cn('text-[10px] mt-1', msg.sender === 'me' ? 'text-white/60' : 'text-stone-400')}>{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="p-3 border-t border-stone-200 dark:border-stone-700">
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">
                    <Paperclip size={18} className="text-stone-500" />
                  </button>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="input-field flex-1 text-sm py-2"
                  />
                  <button onClick={handleSend} className="p-2 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition-colors">
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-stone-400">
              <p className="text-sm">Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
