import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CRMMessage } from '../../types';
import { Mail, Send, CheckCheck, User, Search, Clock } from 'lucide-react';

interface DashboardMessagesProps {
  onNavigate: (path: string) => void;
}

export const DashboardMessages: React.FC<DashboardMessagesProps> = ({ onNavigate }) => {
  const { messages, sendReply, markAsRead, currentAgent } = useApp();
  const [selectedMessage, setSelectedMessage] = useState<CRMMessage | null>(messages[0] || null);
  const [replyText, setReplyText] = useState('');
  const [search, setSearch] = useState('');

  const filteredMessages = messages.filter(m =>
    m.clientName.toLowerCase().includes(search.toLowerCase()) ||
    m.propertyName.toLowerCase().includes(search.toLowerCase()) ||
    m.subject.toLowerCase().includes(search.toLowerCase())
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMessage || !replyText.trim()) return;
    sendReply(selectedMessage.id, replyText);
    setReplyText('');
  };

  const handleSelectMessage = (msg: CRMMessage) => {
    setSelectedMessage(msg);
    if (msg.unread) {
      markAsRead(msg.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A40]">
          Client Communications
        </span>
        <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal" style={{ fontFamily: 'Georgia, serif' }}>
          Confidential Client Messages & Inquiries
        </h1>
        <p className="text-xs text-[#1A1A1A]/70 mt-0.5">
          Direct advisory correspondence from prospective buyers and private sellers.
        </p>
      </div>

      {/* Message Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#1A1A1A]/10 shadow-sm min-h-[600px]">
        {/* Message Inbox Sidebar */}
        <div className="lg:col-span-5 border-r border-[#1A1A1A]/10 flex flex-col">
          <div className="p-4 border-b border-[#1A1A1A]/10">
            <div className="relative">
              <Search className="w-4 h-4 text-[#1A1A1A]/40 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/10 px-3 py-2 pl-9 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#1A1A1A]/5">
            {filteredMessages.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id;
              return (
                <div
                  key={msg.id}
                  onClick={() => handleSelectMessage(msg)}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected ? 'bg-[#F5F2ED] border-l-4 border-[#5A5A40]' : 'hover:bg-[#FAF9F5]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-[#1A1A1A]">{msg.clientName}</span>
                      {msg.unread && (
                        <span className="w-2 h-2 rounded-full bg-[#5A5A40]" />
                      )}
                    </div>
                    <span className="text-[10px] text-[#1A1A1A]/40">{msg.timestamp}</span>
                  </div>

                  <div className="text-xs font-medium text-[#1A1A1A] truncate">{msg.subject}</div>
                  <div className="text-[11px] text-[#1A1A1A]/60 truncate mt-0.5">{msg.lastMessage}</div>
                  <div className="text-[9px] uppercase tracking-wider text-[#5A5A40] font-bold mt-2">
                    {msg.propertyName}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Message Thread View */}
        <div className="lg:col-span-7 flex flex-col justify-between p-6">
          {selectedMessage ? (
            <>
              {/* Thread Header */}
              <div className="border-b border-[#1A1A1A]/10 pb-4 mb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#5A5A40]">
                      {selectedMessage.propertyName}
                    </span>
                    <h2 className="font-serif text-xl text-[#1A1A1A] font-medium" style={{ fontFamily: 'Georgia, serif' }}>
                      {selectedMessage.subject}
                    </h2>
                    <p className="text-xs text-[#1A1A1A]/60">Client: {selectedMessage.clientName} ({selectedMessage.clientEmail})</p>
                  </div>
                </div>
              </div>

              {/* Message History Bubble List */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
                {selectedMessage.thread.map((t) => {
                  const isAgent = t.isUser;
                  return (
                    <div
                      key={t.id}
                      className={`flex flex-col ${isAgent ? 'items-end' : 'items-start'}`}
                    >
                      <div className="flex items-center gap-1.5 mb-1 text-[10px] text-[#1A1A1A]/40">
                        <span className="font-semibold text-[#1A1A1A]">{t.sender}</span>
                        <span>·</span>
                        <span>{t.time}</span>
                      </div>
                      <div
                        className={`max-w-md p-3.5 text-xs leading-relaxed ${
                          isAgent
                            ? 'bg-[#1A1A1A] text-white'
                            : 'bg-[#F5F2ED] text-[#1A1A1A] border-l-2 border-[#5A5A40]'
                        }`}
                      >
                        {t.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Reply Form */}
              <form onSubmit={handleSend} className="pt-4 border-t border-[#1A1A1A]/10 flex gap-2">
                <input
                  type="text"
                  placeholder="Draft confidential response to client..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 bg-[#F5F2ED] border border-[#1A1A1A]/10 px-4 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#5A5A40]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#5A5A40] text-white text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors flex items-center gap-2"
                >
                  <span>Transmit</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-xs text-[#1A1A1A]/50">
              Select a client conversation from the inbox.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
