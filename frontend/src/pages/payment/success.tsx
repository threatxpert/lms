import React from 'react';
import { useRouter } from 'next/router';
import { MainLayout } from '../../components/layout/MainLayout';

export default function PaymentSuccess() {
  const router = useRouter();
  const { payment_id } = router.query;

  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
              <svg
                className="h-6 w-6 text-green-600"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
              Payment Successful!
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Your payment has been processed successfully.
            </p>
            {payment_id && (
              <p className="mt-2 text-sm text-gray-600">
                Payment ID: {payment_id}
              </p>
            )}
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <button
                onClick={() => router.push('/dashboard')}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
} 