
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center">
              <img 
                src="/lovable-uploads/83c7b749-097f-4988-989c-9bcd7215993b.png" 
                alt="BodhBox" 
                className="h-10 w-10" 
              />
              <span className="ml-2 text-xl font-bold text-accardme-purple">BodhBox</span>
            </Link>
            <p className="mt-3 text-sm text-gray-600">
              Your premier platform for cybersecurity education and skills development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-accardme-purple text-sm">Home</Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-600 hover:text-accardme-purple text-sm">Courses</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-accardme-purple text-sm">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-accardme-purple text-sm">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terms" className="text-gray-600 hover:text-accardme-purple text-sm">Terms of Service</Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-600 hover:text-accardme-purple text-sm">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/refund" className="text-gray-600 hover:text-accardme-purple text-sm">Refund Policy</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Contact</h3>
            <ul className="space-y-2">
              <li className="text-gray-600 text-sm">
                Email: info@threatxpert.com
              </li>
              <li className="text-gray-600 text-sm">
                Phone: +91 8079034973
              </li>
              <li className="text-gray-600 text-sm">
                Address: Office 135, Dhanshree Tower, Near Central Spine, Vidhyadhar Nagar, Jaipur - 302039
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} BodhBox by ThreatExpert. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
