import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AIAssistant } from '../lib/ai-assistant';
import { Course } from '../types/course';

interface AIAssistantContextType {
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
  isLoading: boolean;
  error: string | null;
  sendMessage: (message: string) => Promise<void>;
  setCourseContext: (course: Course) => void;
  clearContext: () => void;
}

const AIAssistantContext = createContext<AIAssistantContextType | undefined>(undefined);

export const AIAssistantProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ai = AIAssistant.getInstance();

  const sendMessage = async (message: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const newUserMessage = { role: 'user' as const, content: message };
      setMessages(prev => [...prev, newUserMessage]);

      const response = await ai.chat([...messages, newUserMessage]);

      if (response.error) {
        throw new Error(response.error);
      }

      const newAssistantMessage = { role: 'assistant' as const, content: response.message };
      setMessages(prev => [...prev, newAssistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get response from AI assistant');
    } finally {
      setIsLoading(false);
    }
  };

  const setCourseContext = (course: Course) => {
    ai.setCourseContext(course);
  };

  const clearContext = () => {
    ai.clearContext();
    setMessages([]);
    setError(null);
  };

  return (
    <AIAssistantContext.Provider
      value={{
        messages,
        isLoading,
        error,
        sendMessage,
        setCourseContext,
        clearContext,
      }}
    >
      {children}
    </AIAssistantContext.Provider>
  );
};

export const useAIAssistant = () => {
  const context = useContext(AIAssistantContext);
  if (context === undefined) {
    throw new Error('useAIAssistant must be used within an AIAssistantProvider');
  }
  return context;
};
