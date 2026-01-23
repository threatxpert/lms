import React, { useState } from 'react';
import { Cart, PaymentIntent } from '../../types/payment';

interface PaymentFormProps {
  cart: Cart;
  onSuccess: (paymentId: string) => void;
  onError: (error: string) => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  cart,
  onSuccess,
  onError,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      // TODO: Implement Razorpay integration
      const response = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: cart.total * 100, // Convert to paise
          currency: 'INR',
          receipt: `order_${Date.now()}`,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment order');
      }

      const data: PaymentIntent = await response.json();

      const options = {
        key: process.env.RAZORPAY_KEY_ID,
        amount: data.amount,
        currency: data.currency,
        name: 'BodhBox',
        description: 'Course Purchase',
        order_id: data.id,
        handler: function (response: any) {
          onSuccess(response.razorpay_payment_id);
        },
        prefill: {
          name: 'Customer Name',
          email: 'customer@example.com',
          contact: '9999999999',
        },
        theme: {
          color: '#5E17EB',
        },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
    } catch (error) {
      onError(error instanceof Error ? error.message : 'Payment failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">Payment Summary</h2>
      <div className="space-y-4">
        {cart.items.map(item => (
          <div key={item.courseId} className="flex justify-between">
            <span>{item.title}</span>
            <span>₹{item.price.toLocaleString()}</span>
          </div>
        ))}
        <div className="border-t pt-4">
          <div className="flex justify-between font-bold">
            <span>Total</span>
            <span>₹{cart.total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <button
          onClick={handlePayment}
          disabled={isLoading}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          {isLoading ? 'Processing...' : 'Proceed to Payment'}
        </button>
      </div>

      <div className="mt-4 text-sm text-gray-500">
        <p>Secure payment powered by Razorpay</p>
        <div className="flex items-center mt-2">
          <svg
            className="h-5 w-5 text-green-500 mr-2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span>Your payment information is secure</span>
        </div>
      </div>
    </div>
  );
}; 