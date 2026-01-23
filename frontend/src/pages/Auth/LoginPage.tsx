import { MainLayout } from '@/components/layouts/MainLayout';
import { LoginForm } from '@/components/auth/LoginForm';
import { Card, CardContent } from '@/components/ui/card';

const LoginPage = () => {
  return (
    <MainLayout hideAIAssistant>
      <div className="flex min-h-[calc(100vh-200px)] items-center justify-center py-12 bg-accardme-background">
        <div className="w-full max-w-4xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden bg-white rounded-xl shadow-lg">
            {/* Left side - Image and branding */}
            <div className="hidden md:block relative overflow-hidden bg-accardme-purple">
              <div className="absolute inset-0 bg-gradient-to-br from-accardme-purple to-accardme-purple-dark opacity-90"></div>
              <div className="relative z-10 flex flex-col justify-between h-full p-8 text-white">
                <div>
                  <img 
                    src="/lovable-uploads/83c7b749-097f-4988-989c-9bcd7215993b.png" 
                    alt="BodhBox" 
                    className="h-10 w-10 mb-4" 
                  />
                  <h2 className="text-2xl font-bold mb-2">Welcome to BodhBox</h2>
                  <p className="text-white/80">
                    Your gateway to expert cybersecurity knowledge and skill development.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="mt-1 bg-white/20 rounded-full p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <p className="text-sm">Access to premium cybersecurity courses</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-1 bg-white/20 rounded-full p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <p className="text-sm">Live classes with industry experts</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="mt-1 bg-white/20 rounded-full p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <p className="text-sm">Industry-recognized certificates</p>
                  </div>
                </div>
                
                <div className="pt-4 text-xs text-white/70">
                  © 2024 BodhBox. All rights reserved.
                </div>
              </div>
            </div>
            
            {/* Right side - Login form */}
            <div className="p-4 sm:p-8">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default LoginPage;
