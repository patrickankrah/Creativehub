'use client';

import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { Search, Send, ImageIcon, Smile, MoreVertical, Phone, Video, ArrowLeft, Loader2 } from 'lucide-react';
import { cn, timeAgo } from '@/lib/utils';
import type { ConversationData, MessageData } from '@/types';

export default function MessagesPage() {
  const { data: session } = useSession();
  const [conversations, setConversations] = useState<ConversationData[]>([]);
  const [activeConvo, setActiveConvo] = useState<ConversationData | null>(null);
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [search, setSearch] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchConversations = async () => {
    try {
      const res = await fetch('/api/messages');
      const data = await res.json();
      if (data.success) setConversations(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const selectConversation = async (convo: ConversationData) => {
    setActiveConvo(convo);
    // In production, fetch messages for this conversation
    setMessages(convo.messages || []);
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeConvo || !session) return;
    setSending(true);
    try {
      const otherParticipant = activeConvo.participants?.find(
        (p) => p.user.id !== session.user.id
      );
      if (!otherParticipant) return;

      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientId: otherParticipant.user.id,
          content: newMessage.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setMessages((prev) => [...prev, data.data]);
        setNewMessage('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const getOtherUser = (convo: ConversationData) => {
    return convo.participants?.find((p) => p.user.id !== session?.user?.id)?.user;
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden h-[calc(100vh-160px)] flex">
        {/* Conversations list */}
        <div className={cn('w-full sm:w-80 lg:w-96 border-r border-stone-200 dark:border-stone-800 flex flex-col', activeConvo && 'hidden sm:flex')}>
          <div className="p-4 border-b border-stone-200 dark:border-stone-800">
            <h2 className="text-lg font-display font-bold mb-3">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-stone-100 dark:bg-stone-800 text-sm border-0 focus:ring-2 focus:ring-brand-500/30"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="text-center py-12 px-4">
                <p className="text-stone-500 text-sm">No conversations yet</p>
              </div>
            ) : (
              conversations.map((convo) => {
                const other = getOtherUser(convo);
                if (!other) return null;
                return (
                  <button
                    key={convo.id}
                    onClick={() => selectConversation(convo)}
                    className={cn(
                      'w-full flex items-center gap-3 p-4 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors text-left',
                      activeConvo?.id === convo.id && 'bg-brand-50 dark:bg-brand-500/10'
                    )}
                  >
                    <div className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden flex-shrink-0">
                      {other.image ? (
                        <img src={other.image} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-sm font-bold text-stone-400">{other.name[0]}</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm truncate">{other.name}</span>
                        {convo.lastMessage && (
                          <span className="text-xs text-stone-400">{timeAgo(convo.lastMessage.createdAt)}</span>
                        )}
                      </div>
                      {convo.lastMessage && (
                        <p className="text-xs text-stone-500 truncate mt-0.5">{convo.lastMessage.content}</p>
                      )}
                    </div>
                    {(convo.unreadCount ?? 0) > 0 && (
                      <span className="w-5 h-5 bg-brand-500 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                        {convo.unreadCount}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Chat area */}
        <div className={cn('flex-1 flex flex-col', !activeConvo && 'hidden sm:flex')}>
          {activeConvo ? (
            <>
              {/* Chat header */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-stone-200 dark:border-stone-800">
                <button onClick={() => setActiveConvo(null)} className="sm:hidden p-1"><ArrowLeft size={20} /></button>
                <div className="w-9 h-9 rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                  {getOtherUser(activeConvo)?.image ? (
                    <img src={getOtherUser(activeConvo)!.image!} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-sm font-bold text-stone-400">
                      {getOtherUser(activeConvo)?.name[0]}
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{getOtherUser(activeConvo)?.name}</div>
                  <div className="text-xs text-green-500">Online</div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500"><Phone size={18} /></button>
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500"><Video size={18} /></button>
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500"><MoreVertical size={18} /></button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg) => {
                  const isMine = msg.sender?.id === session?.user?.id;
                  return (
                    <div key={msg.id} className={cn('flex', isMine ? 'justify-end' : 'justify-start')}>
                      <div className={cn('max-w-[70%] px-4 py-2.5 rounded-2xl text-sm', isMine ? 'bg-brand-500 text-white rounded-br-md' : 'bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-white rounded-bl-md')}>
                        <p>{msg.content}</p>
                        <div className={cn('text-[10px] mt-1', isMine ? 'text-white/60' : 'text-stone-400')}>
                          {timeAgo(msg.createdAt)}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-stone-200 dark:border-stone-800">
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500"><ImageIcon size={20} /></button>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 text-sm border-0 focus:ring-2 focus:ring-brand-500/30"
                  />
                  <button className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500"><Smile size={20} /></button>
                  <button onClick={sendMessage} disabled={!newMessage.trim() || sending} className="p-2.5 rounded-xl bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-50 transition-colors">
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center p-8">
              <div>
                <div className="w-20 h-20 bg-stone-100 dark:bg-stone-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-stone-400" />
                </div>
                <h3 className="text-lg font-semibold mb-1">Your messages</h3>
                <p className="text-stone-500 text-sm">Select a conversation to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
