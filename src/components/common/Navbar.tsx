'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { DownloadIcon, MobileIcon } from '@radix-ui/react-icons';


export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);


  // Check if current path is for partners
  const isPartnerPage = pathname?.startsWith('/partner');

  const handleSelectChange = (e: any) => {
    const value = e.value;
    router.push(`/${value}`);
  };

  return (
    <nav className="flex flex-col items-center fixed top-0 left-0 right-0 bg-transparent z-50 mt-4">

      <div className="flex md:justify-around max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 justify-between items-center md:w-full">
        <div className="flex justify-between items-center h-10 sm:h-16">
          {/* Left section: Logo, menu items, and button */}
          <div className="flex items-center justify-center space-x-4 sm:space-x-8 bg-white pr-1 sm:pr-2 pl-2 sm:pl-6 py-4 sm:py-2 rounded-full shadow-md">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/">
                <img src="/assets/logo.svg" alt="Logo" className="h-4 sm:h-8 w-auto" />
              </Link>
            </div>

            {/* Navigation Links */}
            <div className="hidden sm:flex items-center space-x-6">
              <Link
                href="#features"
                className="text-text-muted hover:text-text-DEFAULT px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                About
              </Link>
              <Link
                href="#pricing"
                className="text-text-muted hover:text-text-DEFAULT px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                FAQs
              </Link>
              <Link
                href="#contact"
                className="text-text-muted hover:text-text-DEFAULT px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Company
              </Link>
              <Link
                href={isPartnerPage ? "https://admin-b7ro.onrender.com/auth/signup" : "/download"}
                className={`flex items-center gap-2 px-5 py-2 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary md:py-2.5 md:text-sm md:px-5 ${isPartnerPage ? 'px-6' : ''}`}
              >
                {!isPartnerPage && <MobileIcon className="w-5 h-5 text-white" />}
                <span className="hidden sm:inline">
                  {isPartnerPage ? 'Get Started' : 'Download App'}
                </span>
              </Link>
            </div>
          </div>

          {/* Right section: Selector switch */}
          <div className="flex items-center">
            <div className="ml-4">
              <div className="flex items-center rounded-full bg-white px-2 py-4 sm:py-2 h-full shadow-md">
                <Link
                  href="/customer"
                  className={`px-6 py-2 text-sm font-medium rounded-full transition-colors ${
                    !isPartnerPage
                      ? 'bg-[#E7F0EA] text-primary '
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Customer
                </Link>
                <Link
                  href="/partner"
                  className={`px-6 py-2 text-sm font-medium rounded-full transition-colors ${
                    isPartnerPage
                      ? 'bg-[#E7F0EA] text-primary '
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Partner
                </Link>
              </div>
            </div>
          </div>

          <div className="-mr-2 flex items-center justify-center sm:hidden ml-4 bg-white rounded-full w-12 h-12 shadow-md">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-text-muted hover:text-text-DEFAULT hover:bg-accent focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Icon when menu is closed */}
              <svg
                className={`${isOpen ? 'hidden' : 'block'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
              {/* Icon when menu is open */}
              <svg
                className={`${isOpen ? 'block' : 'hidden'} h-6 w-6`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`${isOpen ? 'block' : 'hidden'} sm:hidden bg-white border-t border-gray-200 w-full gap-4`}
      >
        <div className="pt-2 pb-3 space-y-1 px-4">
          <Link
            href="#features"
            className="block px-3 py-2 text-base font-medium text-text-muted hover:bg-accent rounded-md transition-colors"
          >
            Features
          </Link>
          <Link
            href="#pricing"
            className="block px-3 py-2 text-base font-medium text-text-muted hover:bg-accent rounded-md transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="#contact"
            className="block px-3 py-2 text-base font-medium text-text-muted hover:bg-accent rounded-md transition-colors"
          >
            Contact
          </Link>
          {/* <select
            value={pathname?.split('/')[1] || 'customer'}
            onChange={handleSelectChange}
            className="mt-2 block w-full pl-3 pr-10 py-3 text-base border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
          >
            <option value="customer">Customer</option>
            <option value="partner">Partner</option>
          </select> */}
        </div>
      </div>
    </nav>
  );
}
