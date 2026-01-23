import React from "react";
import { ShieldCheck, User, Lock, Share2, Info } from "lucide-react";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-purple-50 flex items-center justify-center px-4 py-10">
      <main className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-8 text-gray-800">
        <h1 className="text-3xl font-bold text-center text-purple-700 mb-6">Privacy Policy</h1>
        <p className="text-center text-gray-700 mb-6">
          <span className="font-semibold text-purple-600">Threat Expert</span> is committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your information.
        </p>

        {/* Section 1: Info We Collect */}
        <div className="mb-6">
          <div className="flex items-center text-purple-700 text-xl font-semibold mb-2 space-x-2">
            <User className="w-5 h-5" />
            <span>1. Information We Collect</span>
          </div>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
            <li>Name, email, and contact information.</li>
            <li>Payment details for subscriptions.</li>
            <li>Technical info like IP address and browser type.</li>
          </ul>
        </div>

        {/* Section 2: Use of Info */}
        <div className="mb-6">
          <div className="flex items-center text-purple-700 text-xl font-semibold mb-2 space-x-2">
            <Info className="w-5 h-5" />
            <span>2. Use of Information</span>
          </div>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
            <li>To improve services and customer support.</li>
            <li>To send updates and promotional offers (you can opt out).</li>
          </ul>
        </div>

        {/* Section 3: Data Security */}
        <div className="mb-6">
          <div className="flex items-center text-purple-700 text-xl font-semibold mb-2 space-x-2">
            <Lock className="w-5 h-5" />
            <span>3. Data Security</span>
          </div>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
            <li>We use encryption, firewalls, and secure storage.</li>
            <li>No online system is 100% secure, but we take every reasonable precaution.</li>
          </ul>
        </div>

        {/* Section 4: Third-Party Sharing */}
        <div className="mb-6">
          <div className="flex items-center text-purple-700 text-xl font-semibold mb-2 space-x-2">
            <Share2 className="w-5 h-5" />
            <span>4. Third-Party Sharing</span>
          </div>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
            <li>We do not sell or rent your personal info.</li>
            <li>Some anonymized data may be used by trusted third-party tools.</li>
          </ul>
        </div>

        {/* Section 5: Your Rights */}
        <div className="mb-2">
          <div className="flex items-center text-purple-700 text-xl font-semibold mb-2 space-x-2">
            <ShieldCheck className="w-5 h-5" />
            <span>5. Your Rights</span>
          </div>
          <ul className="list-disc list-inside text-gray-700 space-y-1 ml-2">
            <li>You can request access, modification, or deletion of your data.</li>
            <li>Contact us at <a href="mailto:info@threatxpert.com" className="text-purple-600 hover:underline">info@threatxpert.com</a> to make a request.</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default Privacy;
