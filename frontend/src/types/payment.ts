export interface CartItem {
  courseId: string;
  title: string;
  price: number;
  thumbnail?: string;
  educatorName?: string;
  discount?: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  discount?: number;
  finalTotal: number;
  currency: string;
}

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  clientSecret?: string;
  paymentMethod?: string;
  receipt?: string;
  createdAt: Date;
}

export interface PaymentResult {
  success: boolean;
  paymentId: string;
  courseIds: string[];
  error?: string;
  transactionId?: string;
  amount?: number;
  currency?: string;
  timestamp?: Date;
}

export interface PaymentHistory {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: string;
  courseIds: string[];
  createdAt: Date;
  paymentMethod: string;
  transactionId?: string;
  receipt?: string;
  refunded?: boolean;
  refundAmount?: number;
  refundReason?: string;
  refundDate?: Date;
}

export interface RefundRequest {
  id: string;
  paymentId: string;
  userId: string;
  amount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
  processedAt?: Date;
  processedBy?: string;
  notes?: string;
} 