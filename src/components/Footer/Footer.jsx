import React from 'react';
import { Facebook, Twitter, Linkedin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-10 pb-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand Info */}

        <div>
          <h2 className="text-xl font-bold text-white mb-3">GlobexTrade</h2>
          <p className="text-sm text-gray-400">
            Connecting bulk suppliers with global retailers and resellers. Simplifying wholesale trade with secure logistics and modern tech.
          </p>
        </div>

        {/* Contact Details */}

        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Contact</h3>
          <ul className="text-sm space-y-2">
            <li className="flex items-center gap-2">
              <Mail size={16} /> support@globextrade.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> +1 (555) 123-4567
            </li>
            <li>123 Trade Park, NY, USA</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link to="/all-products" className="hover:text-blue-400 transition">All Products</Link></li>
            <li><Link to="/add-product" className="hover:text-blue-400 transition">Add Product</Link></li>
            <li><Link to="/terms" className="hover:text-blue-400 transition">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Social Media */}
        
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Follow Us</h3>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/" aria-label="Facebook" className="hover:text-blue-500 transition">
              <Facebook size={20} />
            </a>
            <a href="https://x.com/" aria-label="Twitter" className="hover:text-sky-400 transition">
              <Twitter size={20} />
            </a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn" className="hover:text-blue-300 transition">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>


      <div className="text-center text-sm text-gray-500 mt-10 border-t border-gray-700 pt-4">
        &copy; {new Date().getFullYear()} GlobexTrade. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
