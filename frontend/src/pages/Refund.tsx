import React from "react";
import { BadgeDollarSign, Ban, RefreshCcw, Clock } from "lucide-react";

const Refund = () => {
  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">Refund Policy</h1>
        <p className="text-center text-gray-700 mb-8">
          At <span className="font-semibold text-purple-600">Threat Expert</span>, customer satisfaction is our priority. Our refund policy is as follows:
        </p>

        {/* Section 1 */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-purple-700 font-semibold text-xl">
            <BadgeDollarSign className="w-5 h-5" />
            <span>1. Eligibility for Refund</span>
          </div>
          <ul className="ml-7 mt-2 list-disc text-gray-700 space-y-1">
            <li>Refunds apply only to payments made within the last 30 days for unused services.</li>
            <li>Promotional or discounted plans are non-refundable.</li>
          </ul>
        </div>

        {/* Section 2 */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-purple-700 font-semibold text-xl">
            <Ban className="w-5 h-5" />
            <span>2. Non-Refundable Services</span>
          </div>
          <ul className="ml-7 mt-2 list-disc text-gray-700 space-y-1">
            <li>Custom cybersecurity solutions, consulting fees, and completed services are non-refundable.</li>
            <li>No refunds for partial usage of a service period.</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-purple-700 font-semibold text-xl">
            <RefreshCcw className="w-5 h-5" />
            <span>3. Refund Process</span>
          </div>
          <p className="ml-7 mt-2 text-gray-700">
           To request a refund, contact our support team at <strong>info@threatxpert.com</strong> with order details.
          </p>
          <p className="ml-7 text-gray-700">Include proof of purchase and a valid reason for the refund.</p>
        </div>

        {/* Section 4 */}
        <div>
          <div className="flex items-center space-x-2 text-purple-700 font-semibold text-xl">
            <Clock className="w-5 h-5" />
            <span>4. Processing Time</span>
          </div>
          <ul className="ml-7 mt-2 list-disc text-gray-700 space-y-1">
            <li>Approved refunds are processed within 7-14 business days.</li>
            <li>Refunds are issued to the original payment method.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Refund;