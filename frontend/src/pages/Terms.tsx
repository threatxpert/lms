import React from "react";
import { ShieldCheck, BookOpenCheck, Scale } from "lucide-react";

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">Terms and Conditions</h1>
        <p className="text-center text-gray-700 mb-8">
          Welcome to <span className="font-semibold text-purple-600">BodhBox</span>. By accessing or using our website, you agree to comply with the following terms and conditions.
        </p>

        {/* Section 1 */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-purple-700 font-semibold text-xl">
            <ShieldCheck className="w-5 h-5" />
            <span>1. Acceptance of Terms</span>
          </div>
          <p className="ml-7 mt-2 text-gray-700">
            By using our website, you acknowledge that you have read, understood, and agreed to these terms.
          </p>
        </div>

        {/* Section 2 */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 text-purple-700 font-semibold text-xl">
            <BookOpenCheck className="w-5 h-5" />
            <span>2. Use of Services</span>
          </div>
          <ul className="ml-9 mt-2 list-disc text-gray-700 space-y-1">
            <li>Use services lawfully.</li>
            <li>No unauthorized use, distribution, or reproduction.</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div>
          <div className="flex items-center space-x-2 text-purple-700 font-semibold text-xl">
            <Scale className="w-5 h-5" />
            <span>3. Intellectual Property</span>
          </div>
          <ul className="ml-9 mt-2 list-disc text-gray-700 space-y-1">
            <li>All content is owned by Threat Expert.</li>
            <li>Unauthorized use may lead to legal action.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Terms;