import { useState } from 'react';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { mockCourses } from '@/data/mockData';
import { ShoppingCart, Trash2, CheckCircle } from 'lucide-react';
import { toast } from '@/components/ui/sonner';

const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Get full course details for cart items
  const cartItems = cart.items;
  
  // Format total price to INR
  const formattedTotalPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(cart.finalTotal || 0);
  
  const handleCheckout = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate API request delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Payment successful! You are now enrolled in the course(s).');
      clearCart();
      
      // Redirect to dashboard after successful checkout
      window.location.href = '/dashboard';
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('An error occurred during checkout. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Shopping Cart</h1>
          {cartItems.length > 0 && (
            <Button 
              variant="ghost" 
              onClick={() => clearCart()}
              className="text-red-500 hover:text-red-700 hover:bg-red-50"
            >
              Clear Cart
            </Button>
          )}
        </div>
        
        {cartItems.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <div className="flex justify-center mb-4">
                <ShoppingCart className="h-16 w-16 text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
              <p className="text-gray-600 mb-6">Looks like you haven't added any courses to your cart yet.</p>
              <Button 
                onClick={() => window.location.href = '/courses'}
                className="bg-accardme-purple hover:bg-accardme-purple-dark"
              >
                Browse Courses
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map(item => (
                <Card key={item.courseId}>
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="w-full sm:w-32 h-24 overflow-hidden rounded">
                        <img 
                          src={item.thumbnail || '/placeholder.svg'} 
                          alt={item.title} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-sm text-gray-500 mb-2">By {item.educatorName || 'Unknown Instructor'}</p>
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-accardme-purple">
                            {new Intl.NumberFormat('en-IN', {
                              style: 'currency',
                              currency: 'INR',
                              maximumFractionDigits: 0,
                            }).format(item.price)}
                          </p>
                          <Button 
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.courseId)}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                  <CardDescription>Review your order details</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formattedTotalPrice}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>
                        {new Intl.NumberFormat('en-IN', {
                          style: 'currency',
                          currency: 'INR',
                          maximumFractionDigits: 0,
                        }).format(cart.discount || 0)}
                      </span>
                    </div>
                    <div className="border-t pt-4 flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span>{formattedTotalPrice}</span>
                    </div>
                    
                    <Button 
                      onClick={handleCheckout}
                      disabled={isProcessing} 
                      className="w-full bg-accardme-purple hover:bg-accardme-purple-dark"
                    >
                      {isProcessing ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Processing...
                        </>
                      ) : 'Proceed to Checkout'}
                    </Button>
                    
                    <div className="mt-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Secure payment</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span>Full refund within 7 days if not satisfied</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default CartPage;
