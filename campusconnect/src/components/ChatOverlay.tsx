import React, { useState, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2 } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

interface Message {
  id?: number;
  senderId: number;
  recipientId: number;
  content: string;
  timestamp: string;
  senderName?: string;
}

const ChatOverlay: React.FC = () => {
  const { userId } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [activeChatId, setActiveChatId] = useState<number | null>(null);
  const [activeChatName, setActiveChatName] = useState('Chat');
  const [newMessage, setNewMessage] = useState('');
  const { messages: wsMessages, sendMessage } = useChat();
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Listen for external "Open Chat" requests
  useEffect(() => {
    const handleOpenChat = (e: any) => {
        const { id, name } = e.detail;
        setActiveChatId(id);
        setActiveChatName(name);
        setIsOpen(true);
    };
    window.addEventListener('openChat', handleOpenChat);
    return () => window.removeEventListener('openChat', handleOpenChat);
  }, []);

  // Fetch history when activeChatId changes
  useEffect(() => {
    if (activeChatId && userId) {
      setIsLoading(true);
      axios.get(`/api/chat/history?u1=${userId}&u2=${activeChatId}`)
        .then(res => setChatHistory(res.data))
        .finally(() => setIsLoading(false));
    }
  }, [activeChatId, userId]);

  // Combined messages
  const currentChatMessages = [...chatHistory, ...wsMessages.filter(m => 
    (m.senderId === activeChatId && m.recipientId === userId) ||
    (m.senderId === userId && m.recipientId === activeChatId)
  )];

  // Scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentChatMessages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChatId) return;
    
    sendMessage(activeChatId, newMessage);
    setNewMessage('');
  };

  if (!isOpen) {
    return (
      <button className="chat-trigger" onClick={() => setIsOpen(true)}>
        <MessageSquare size={24} />
      </button>
    );
  }

  return (
    <div className="chat-window-fixed">
      <div className="chat-header">
        <h3 className="section-title">{activeChatName}</h3>
        <button className="close-chat-btn" onClick={() => setIsOpen(false)}><X size={20} /></button>
      </div>

      <div className="chat-body" ref={scrollRef}>
        {!activeChatId ? (
          <div className="empty-chat-state">
             <MessageSquare size={40} className="mb-2 opacity-20" />
             <p>Select a user to start chatting</p>
          </div>
        ) : isLoading ? (
          <div className="loading-chat-state">
            <Loader2 className="animate-spin" />
            <p>Loading history...</p>
          </div>
        ) : (
          <div className="message-list">
            {currentChatMessages.map((m, idx) => (
              <div key={idx} className={`message-bubble ${m.senderId === userId ? 'me' : 'them'}`}>
                {m.content}
              </div>
            ))}
          </div>
        )}
      </div>

      {activeChatId && (
        <form className="chat-footer" onSubmit={handleSend}>
          <input 
            type="text" 
            className="form-input" 
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            autoFocus
          />
          <button type="submit" className="btn-primary btn-icon" disabled={!newMessage.trim()}>
            <Send size={18} />
          </button>
        </form>
      )}
    </div>
  );
};

export default ChatOverlay;
