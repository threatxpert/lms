
import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAIAssistant } from '@/contexts/AIAssistantContext';
import { MessageSquare, Send, X, Bot, CornerUpLeft } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const AIAssistantWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const { messages, isProcessing, sendMessage, clearMessages } = useAIAssistant();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom of messages when new messages are added
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  // Focus input when chat is opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isProcessing) {
      sendMessage(input);
      setInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed right-6 bottom-6 p-4 rounded-full shadow-lg z-40 transition-all duration-300",
          isOpen ? "bg-red-500 hover:bg-red-600" : "bg-accardme-purple hover:bg-accardme-purple-dark"
        )}
      >
        {isOpen ? (
          <X className="h-6 w-6 text-white" />
        ) : (
          <MessageSquare className="h-6 w-6 text-white" />
        )}
      </button>

      {/* Chat window */}
      <div
        className={cn(
          "fixed right-6 bottom-20 w-80 sm:w-96 bg-white rounded-lg shadow-2xl z-40 overflow-hidden transition-all duration-300 flex flex-col",
          isOpen ? "opacity-100 h-[500px]" : "opacity-0 h-0 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="bg-accardme-purple text-white p-3 flex items-center justify-between">
          <div className="flex items-center">
            <Bot className="h-5 w-5 mr-2" />
            <h3 className="font-medium">AI Research Assistant</h3>
          </div>
          <button 
            onClick={() => clearMessages()} 
            className="p-1 hover:bg-accardme-purple-dark rounded"
            title="Clear conversation"
          >
            <CornerUpLeft className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <ScrollArea 
          className="flex-1 p-3 overflow-y-auto" 
          ref={scrollAreaRef}
        >
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={cn(
                  "flex",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-lg p-3",
                    msg.role === "user"
                      ? "bg-accardme-purple text-white rounded-br-none"
                      : "bg-gray-100 text-gray-800 rounded-bl-none"
                  )}
                >
                  {msg.role === "assistant" && (
                    <div className="flex items-center mb-1">
                      <Avatar className="h-5 w-5 mr-1">
                        <AvatarFallback className="bg-accardme-purple-light text-white text-xs">AI</AvatarFallback>
                      </Avatar>
                      <span className="text-xs font-medium text-accardme-purple">Assistant</span>
                    </div>
                  )}
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-3 max-w-[85%] rounded-bl-none">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-accardme-purple animate-pulse"></div>
                    <div className="w-2 h-2 rounded-full bg-accardme-purple animate-pulse delay-300"></div>
                    <div className="w-2 h-2 rounded-full bg-accardme-purple animate-pulse delay-600"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input area */}
        <form onSubmit={handleSend} className="p-3 border-t border-gray-200">
          <div className="relative">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything about cybersecurity..."
              className="resize-none pr-10 min-h-[80px]"
              ref={inputRef}
            />
            <Button
              type="submit"
              disabled={!input.trim() || isProcessing}
              className="absolute right-2 bottom-2 p-1 h-auto rounded-full bg-accardme-purple hover:bg-accardme-purple-dark"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AIAssistantWidget;
