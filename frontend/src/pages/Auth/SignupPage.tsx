
import { MainLayout } from '@/components/layouts/MainLayout';
import { SignupForm } from '@/components/auth/SignupForm';

const SignupPage = () => {
  return (
    <MainLayout hideAIAssistant>
      <div className="flex min-h-[calc(100vh-200px)] items-center justify-center py-12">
        <SignupForm />
      </div>
    </MainLayout>
  );
};

export default SignupPage;
