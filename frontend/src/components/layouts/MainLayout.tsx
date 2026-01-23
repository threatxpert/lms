
import React, { ReactNode } from 'react';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import AIAssistantWidget from '@/components/shared/AIAssistantWidget';

interface MainLayoutProps {
  children: ReactNode;
  hideAIAssistant?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ 
  children,
  hideAIAssistant = false
}) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      
      {!hideAIAssistant && <AIAssistantWidget />}
    </div>
  );
};
