import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SupportRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  category: string;
  message?: string;
  timestamp: string;
  isRead: boolean;
}

interface ChatContextType {
  supportRequests: SupportRequest[];
  addSupportRequest: (request: Omit<SupportRequest, 'id' | 'isRead'>) => void;
  markAsRead: (id: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [supportRequests, setSupportRequests] = useState<SupportRequest[]>([]);

  const addSupportRequest = (request: Omit<SupportRequest, 'id' | 'isRead'>) => {
    const newRequest: SupportRequest = {
      ...request,
      id: Date.now().toString(),
      isRead: false
    };
    setSupportRequests(prev => [newRequest, ...prev]);
  };

  const markAsRead = (id: string) => {
    setSupportRequests(prev =>
      prev.map(request =>
        request.id === id ? { ...request, isRead: true } : request
      )
    );
  };

  return (
    <ChatContext.Provider value={{ supportRequests, addSupportRequest, markAsRead }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
};