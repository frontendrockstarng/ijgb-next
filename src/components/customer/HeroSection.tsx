import React from 'react';
import Link from 'next/link';
import { FaApple, FaGooglePlay } from 'react-icons/fa';

export default function HeroSection(): React.JSX.Element {
  return (
    <div className="bg-bg-light min-h-screen flex flex-col justify-between pt-12 xs:pt-16 sm:pt-20 md:pt-24">
      {/* Hero Content Section */}
      <div className="flex-1 flex flex-col justify-center items-center">
        <div className="w-full max-w-4xl mx-auto py-0 px-4 sm:px-6 sm:pt-10 lg:px-8 text-center">
          <div className="hero-content flex flex-col items-center">
            <h1 className="text-3xl w-full font-extrabold tracking-tight text-text-DEFAULT sm:text-3xl md:text-6xl">
              Your Premium Lifestyle Passport in Nigeria
              <span className="inline-flex items-baseline ml-2">
                <img src="../assets/naijaheroflag.svg " alt="IJGB" width={32} height={32} />
              </span>
            </h1>
            <p className="mt-7 max-w-2xl mx-auto text-md text-text-muted md:text-md">
              Say goodbye to multiple memberships. IJGB-App gives you flexible access to top gyms,
              spas, salons, and event venues using one subscription and a smart credit system.
            </p>
            <div className="mt-10 w-full sm:w-1/2 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link
                href="#get-started"
                className="flex items-center gap-2 px-5 py-3 border border-transparent text-base font-medium rounded-full text-white bg-primary hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary md:py-4 md:text-lg md:px-5"
              >
                <FaApple className="w-8 h-8" />
                <span className="h-6 w-px bg-white/50 mx-1"></span>
                <FaGooglePlay className="w-6 h-6 mr-1" />
                Download App
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="w-full mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <img
            src="../assets/heroImg.png"
            alt="IJGB Hero Image"
            className="w-full max-w-7xl mx-auto"
          />
        </div>
      </div>
    </div>
  );
}
