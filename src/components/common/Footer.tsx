'use client';

import Link from 'next/link';
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaApple,
  FaGooglePlay,
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-white text-text-DEFAULT pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Footer */}
        <div className="topFooterContainer grid grid-cols-1 lg:grid-cols-2">
          <div className="textContent mb-5">
            <h2 className="text-4xl font-extrabold text-dark sm:text-5xl">Stay in the loop</h2>
            <p className="text-text-muted text-xs leading-relaxed mt-4 w-full md:w-[50%]">
              Be the first to get updates on our latest content, special offers, and new features.
            </p>
          </div>
          <div className="sub-content flex items-center justify-between">
            <input
              type="email"
              placeholder="Enter your email"
              className="border border-gray-200 w-full md:w-[76%] px-6 py-3 rounded-full"
            />
            <button className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full">
              Subscribe
            </button>
          </div>
        </div>
        {/* Divider */}
        <div className="border-t border-gray-200 my-12"></div>
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Logo and short description */}
          <div className="space-y-8">
            <div className="flex items-center space-x-2">
              <img src="../assets/logo.svg" alt="IJGB Logo" />
            </div>
            <p className="text-text-muted text-xs leading-relaxed">
              The App for Unlimited Access to Wellness, Fitness & Lifestyle in Nigeria.
            </p>
            <p className="text-gray-500 text-xs mb-4 md:mb-0">
              © {new Date().getFullYear()} IJGB. All rights reserved.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Pricing', 'Contact Us'].map(item => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-text-DEFAULT hover:text-text-muted text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Privacy Policy */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Privacy Policy</h3>
            <ul className="space-y-3">
              {['Help Center', 'Terms of Service', 'Privacy Policy', 'FAQ'].map(item => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-text-DEFAULT hover:text-text-muted text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Legal</h3>
            <ul className="space-y-3">
              {['Help Center', 'Terms of Service', 'Privacy Policy', 'FAQ'].map(item => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-text-DEFAULT hover:text-text-muted text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact us */}
          <div>
            <div className="mb-6 flex space-x-4">
              <a href="#" className="text-text-dark hover:text-primary transition-colors">
                <FaInstagram size={24} />
              </a>
              <a href="#" className="text-text-dark hover:text-primary transition-colors">
                <FaFacebookF size={24} />
              </a>
              <a href="#" className="text-text-dark hover:text-primary transition-colors">
                <FaTwitter size={24} />
              </a>
            </div>
            <div className="flex flex-col space-y-4">
              <a href="mailto:support@ijgb.com" className="text-text-muted text-sm leading-relaxed">
                Support@ijgb.com
              </a>
              <a href="tel:+2348123456789" className="text-text-muted text-sm leading-relaxed">
                +2348123456789
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
